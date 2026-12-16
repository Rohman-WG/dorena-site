"""Server lokal DORENA (hanya butuh Python 3). Jalankan: python serve.py [port]"""
import http.server, socketserver, sys, os, webbrowser, threading
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", PORT), H) as s:
    url = f"http://localhost:{PORT}"
    print(f"DORENA berjalan di {url}  (tekan Ctrl+C untuk berhenti)")
    threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try: s.serve_forever()
    except KeyboardInterrupt: print("\nServer dihentikan.")
