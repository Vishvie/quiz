import http.server
import json
import os
import socketserver

PORT = 8000
DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".data")
os.makedirs(DATA_DIR, exist_ok=True)
DATA_FILE = os.path.join(DATA_DIR, "attempts.json")
CANDIDATES_FILE = os.path.join(DATA_DIR, "candidates.json")

# Migrate old root attempts.json if present
OLD_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "attempts.json")
if os.path.exists(OLD_FILE) and not os.path.exists(DATA_FILE):
    try:
        import shutil
        shutil.copyfile(OLD_FILE, DATA_FILE)
    except Exception:
        pass

import re

def get_candidate_key(raw_name):
    cleaned = re.sub(r"[._,]+", " ", str(raw_name or "")).strip()
    tokens = [t for t in cleaned.split() if t]
    if not tokens:
        return "anonymous"
    primary = tokens[0]
    if len(tokens) > 1 and len(tokens[0]) == 1 and len(tokens[1]) > 1:
        primary = tokens[1]
    stripped = re.sub(r"[^a-z0-9]", "", primary.lower())
    return stripped or primary.lower()

def format_display_name(raw_name):
    trimmed = " ".join(str(raw_name or "").split())
    if not trimmed:
        return "Anonymous"
    has_lower = bool(re.search(r"[a-z]", trimmed))
    has_upper = bool(re.search(r"[A-Z]", trimmed))
    starts_upper = bool(re.match(r"^[A-Z]", trimmed))
    if starts_upper and has_lower:
        return trimmed
    if not has_upper or not has_lower:
        return " ".join(w[:1].upper() + w[1:].lower() for w in trimmed.split())
    return trimmed[:1].upper() + trimmed[1:]

def pick_display_name(attempts):
    raw_names = [" ".join(str(a.get("candidateName") or "").split()) for a in attempts if isinstance(a, dict)]
    raw_names = [n for n in raw_names if n]
    if not raw_names:
        return "Anonymous"
    def rank(raw):
        has_lower = bool(re.search(r"[a-z]", raw))
        has_upper = bool(re.search(r"[A-Z]", raw))
        starts_upper = bool(re.match(r"^[A-Z]", raw))
        score = 3 if (starts_upper and has_lower) else (1 if (not has_upper or not has_lower) else 0)
        tokens = [t for t in re.sub(r"[._,]+", " ", raw).split() if t]
        if len(tokens) == 1:
            score += 1
        fmt = format_display_name(raw)
        return (-score, len(fmt), fmt)
    return rank(min(raw_names, key=rank))[2]

def build_candidates_tree(attempts):
    """Group attempts hierarchically: candidates -> normalized name -> days -> day-X -> subjects -> subjectId."""
    grouped = {}
    for att in attempts:
        if not isinstance(att, dict):
            continue
        key = get_candidate_key(att.get("candidateName"))
        grouped.setdefault(key, []).append(att)

    tree = {"candidates": {}}
    for key, cand_attempts in grouped.items():
        display_name = pick_display_name(cand_attempts)
        cand_node = tree["candidates"].setdefault(display_name, {"candidateName": display_name, "days": {}})
        for att in cand_attempts:
            day_num = att.get("day") or 1
            day_key = f"day-{day_num}"
            subj_key = str(att.get("subjectId") or "general").strip() or "general"
            day_node = cand_node["days"].setdefault(day_key, {"day": day_num, "subjects": {}})
            subj_list = day_node["subjects"].setdefault(subj_key, [])
            subj_list.append(att)
    return tree

def load_attempts():
    if not os.path.exists(DATA_FILE):
        return []
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []

def save_attempts(attempts):
    try:
        with open(DATA_FILE, "w", encoding="utf-8") as f:
            json.dump(attempts, f, indent=2)
        with open(CANDIDATES_FILE, "w", encoding="utf-8") as f:
            json.dump(build_candidates_tree(attempts), f, indent=2)
    except Exception as e:
        print("Error saving attempts:", e)

class QuizServerHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Enable CORS so any device/origin can connect without issues
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        # Prevent aggressive browser caching during updates
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        if self.path == "/api/attempts":
            attempts = load_attempts()
            data = json.dumps(attempts).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        if self.path == "/api/candidates":
            tree = build_candidates_tree(load_attempts())
            data = json.dumps(tree).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        super().do_GET()

    def do_POST(self):
        if self.path == "/api/attempts":
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length)
            try:
                new_attempt = json.loads(body.decode("utf-8"))
                attempts = load_attempts()
                new_id = new_attempt.get("id")
                if new_id:
                    attempts = [a for a in attempts if a.get("id") != new_id]
                attempts.insert(0, new_attempt)
                save_attempts(attempts)
                
                resp = json.dumps({"status": "ok", "total": len(attempts)}).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(resp)))
                self.end_headers()
                self.wfile.write(resp)
            except Exception as e:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(json.dumps({"error": str(e)}).encode("utf-8"))
            return

        if self.path == "/api/attempts/delete":
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length)
            try:
                payload = json.loads(body.decode("utf-8"))
                att_id = payload.get("id")
                attempts = load_attempts()
                if att_id:
                    attempts = [a for a in attempts if a.get("id") != att_id]
                    save_attempts(attempts)
                resp = json.dumps({"status": "deleted", "id": att_id, "remaining": len(attempts)}).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(resp)))
                self.end_headers()
                self.wfile.write(resp)
            except Exception as e:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(json.dumps({"error": str(e)}).encode("utf-8"))
            return

        if self.path == "/api/attempts/clear":
            save_attempts([])
            resp = json.dumps({"status": "cleared"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(resp)))
            self.end_headers()
            self.wfile.write(resp)
            return

        super().do_POST()

if __name__ == "__main__":
    # Bind to 0.0.0.0 so all devices on Wi-Fi / LAN can connect
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), QuizServerHandler) as httpd:
        print(f"Quiz Server running on port {PORT} (0.0.0.0) with shared database {DATA_FILE}")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
