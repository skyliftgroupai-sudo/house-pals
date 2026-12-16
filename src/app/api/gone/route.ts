const body = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page removed | House Pals</title><body style="font:18px/1.6 system-ui;max-width:34rem;margin:15vh auto;padding:0 1.5rem;color:#191d20"><h1>This page has been removed</h1><p>It isn’t part of the House Pals website anymore. <a style="color:#b01651" href="/">Go to the homepage</a> or call <a style="color:#b01651" href="tel:+14159224333">(415) 922-4333</a>.</p></body></html>`;

export function GET() {
  return new Response(body, { status: 410, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } });
}
