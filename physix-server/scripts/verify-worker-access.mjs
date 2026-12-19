const [site, accessHost] = process.argv.slice(2);
if (!site || !accessHost) {
    console.error('Usage: node verify-worker-access.mjs <site URL> <Access team hostname>');
    process.exit(1);
}

for (const [method, path] of [
    ['GET', '/'],
    ['GET', '/api/health'],
    ['POST', '/api/ai/assist'],
]) {
    const response = await fetch(new URL(path, site), {
        method,
        redirect: 'manual',
        signal: AbortSignal.timeout(10_000),
        ...(method === 'POST' && {
            headers: { 'content-type': 'application/json' },
            body: '{}',
        }),
    });
    const location = response.headers.get('location');
    const redirect = location ? new URL(location, site) : null;
    if (
        response.status !== 302 ||
        redirect?.origin !== `https://${accessHost}` ||
        !redirect.pathname.startsWith('/cdn-cgi/access/login/')
    ) {
        console.error(`${method} ${path} returned HTTP ${response.status} without the expected Access login redirect`);
        process.exitCode = 1;
    } else {
        console.log(`${method} ${path} requires Cloudflare Access sign-in`);
    }
    await response.body?.cancel();
}
