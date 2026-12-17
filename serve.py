"""Tiny local server for testing the mini app. Run start-test.bat instead of this directly."""
import http.server, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
                      '.webp': 'image/webp', '.svg': 'image/svg+xml', '.md': 'text/plain'}
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def log_message(self, *a):
        pass

print('Serving the app on http://localhost:8080  (close this window to stop)')
http.server.ThreadingHTTPServer(('127.0.0.1', 8080), Handler).serve_forever()
