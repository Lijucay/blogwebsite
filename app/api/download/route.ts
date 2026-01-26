import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');
    const fileName = searchParams.get('filename') || 'download.pdf';
    const safeFilename = fileName.replace(/[^a-zA-Z0-9.\-_]/g, '');

    if (!url) return new NextResponse('Missing URL', { status: 400 });

    const allowedDomain = 'public.blob.vercel-storage.com';

    try {
        const parsedUrl = new URL(url);
        if (!parsedUrl.hostname.endsWith(allowedDomain)) {
            return new NextResponse('Forbidden', { status: 403 });
        }
    } catch {
        return new NextResponse('Invalid URL', { status: 400 })
    }

    const response = await fetch(url);

    if (!response.ok) return new NextResponse('Download failed', { status: response.status });

    const contentType = response.headers.get('content-type');
    if (contentType !== 'application/pdf') {
        return new NextResponse('Not a PDF', { status: 400 });
    }

    return new NextResponse(response.body, {
        headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="${safeFilename}"`,
            'X-Content-Type-Options': 'nosniff',
            'Content-Length': response.headers.get('Content-Length') || ''
        },
    });
}