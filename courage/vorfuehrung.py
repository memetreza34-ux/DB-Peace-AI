"""Optionale Vorführung im gemeinsamen, vertrauenswürdigen WLAN."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from ipaddress import ip_address
from pathlib import Path
import subprocess
import sys

app = Path(__file__).with_name("index.html").read_bytes()

class Demo(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path not in ("/", "/index.html"):
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(app)))
        self.end_headers()
        self.wfile.write(app)

    def log_message(self, *args):
        pass

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Bitte lokale WLAN-IPv4-Adresse als Argument angeben.")
    ip = ip_address(sys.argv[1])
    if ip.version != 4 or not ip.is_private or ip.is_unspecified or ip.is_reserved:
        sys.exit("Bitte private lokale IPv4-Adresse verwenden.")
    with ThreadingHTTPServer((str(ip), 8074), Demo) as server:
        url = f"http://{ip}:8074/"
        print(url, "– Ende mit Strg+C", flush=True)
        try:
            subprocess.run(["qrencode", "-t", "ANSIUTF8", url], check=True)
        except (FileNotFoundError, subprocess.CalledProcessError):
            print("QR-Code nicht verfügbar. Adresse manuell eingeben.")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
