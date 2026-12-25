"""Serve the static export locally, including parallel Next.js chunk requests."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 128


if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory="out")
    with PreviewServer(("127.0.0.1", 4173), handler) as server:
        print("Portfolio preview at http://127.0.0.1:4173/", flush=True)
        server.serve_forever()
