#!/usr/bin/env python3
"""Targeted GSC query-gap, canonical (www), primary-source citation, and dateModified enhancements for 12 priority 2026-12-26 GSC articles."""

from __future__ import annotations

import datetime
import html as html_mod
import json
import re
from pathlib import Path

ROOT = Path("/Users/wasee/Desktop/Wasee/Think-tech-Main")
ARTICLES_DIR = ROOT / "articles"
SITEMAP_FILE = ROOT / "sitemap.xml"

TODAY_ISO = datetime.date.today().isoformat()
TODAY_DISP = datetime.date.today().strftime("%b %-d, %Y")

ENHANCEMENTS = {
    "manage-edge-device-fleets-across-multiple-customer-sites": {
        "callout": (
            '<aside class="article-callout article-callout--info" id="device-fleet-firewall-settings">'
            '<div class="article-callout__title">Device Fleet Firewall Configuration &amp; Settings Checklist</div>'
            '<p>For outbound-only <strong>device fleet firewall configuration</strong> across customer sites, keep all inbound WAN ports closed, '
            'allow outbound TCP <code>443</code> (mTLS control plane &amp; container registry pulls) and UDP <code>123</code> (NTP clock sync for certificate validation), '
            'and restrict local management interfaces to an isolated VLAN or WireGuard/Tailscale bastion.</p></aside>'
        ),
        "refs": [
            ("Cloudflare Zero Trust & Tunnel Architecture", "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/"),
            ("Tailscale Knowledge Base", "https://tailscale.com/kb"),
            ("Docker Packet Filtering & Firewalls", "https://docs.docker.com/engine/network/packet-filtering-firewalls/"),
        ],
    },
    "how-to-write-product-requirements-document-prd": {
        "callout": (
            '<aside class="article-callout article-callout--info" id="prd-outline-quick-check">'
            '<div class="article-callout__title">Essential PRD Outline Elements</div>'
            '<p>Every lean <strong>product requirements document (PRD)</strong> needs five non-negotiable blocks: problem statement &amp; target user, '
            'measurable success metrics, explicit scope boundaries (in/out of scope), acceptance criteria per user flow, and rollout/telemetry dependencies.</p></aside>'
        ),
        "refs": [
            ("Bessemer Venture Partners Atlas", "https://www.bvp.com/atlas"),
            ("NIST Software & AI Risk Management", "https://www.nist.gov/itl/ai-risk-management-framework"),
        ],
    },
    "how-to-automate-lead-collection-website-forms-google-sheets": {
        "callout": "",
        "refs": [
            ("Google Sheets API Official Documentation", "https://developers.google.com/workspace/sheets/api"),
            ("n8n Webhook Node Documentation", "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/"),
            ("HubSpot Developer API Overview", "https://developers.hubspot.com/docs/api/overview"),
        ],
    },
    "connect-mcp-server-customer-identity-provider-sso": {
        "callout": (
            '<aside class="article-callout article-callout--info" id="mcp-oauth21-spec-note">'
            '<div class="article-callout__title">MCP OAuth 2.1 &amp; Streamable HTTP Compliance</div>'
            '<p>Under the current Model Context Protocol (MCP) specification (now stewarded by the Linux Foundation&rsquo;s Agentic AI Foundation), '
            'remote Streamable HTTP servers act as <strong>OAuth 2.1 Resource Servers</strong>: advertise <strong>RFC 9728</strong> Protected Resource Metadata, '
            'require <strong>RFC 8707</strong> Resource Indicators + PKCE (S256), and strictly forbid token passthrough.</p></aside>'
        ),
        "refs": [
            ("MCP Authorization Specification (OAuth 2.1)", "https://modelcontextprotocol.io/specification/latest/basic/authorization"),
            ("RFC 9728 — OAuth 2.0 Protected Resource Metadata", "https://www.rfc-editor.org/rfc/rfc9728"),
            ("RFC 8707 — Resource Indicators for OAuth 2.0", "https://www.rfc-editor.org/rfc/rfc8707"),
        ],
    },
    "audit-data-access-mcp-servers-regulated-environments": {
        "callout": (
            '<aside class="article-callout article-callout--info">'
            '<div class="article-callout__title">MCP Audit Logging &amp; Transport Alignment</div>'
            '<p>Pair immutable append-only audit events with <strong>MCP Streamable HTTP</strong> per-request identity context and '
            '<strong>OAuth 2.1</strong> audience-bound tokens (RFC 8707) so every tool call maps unambiguously to an authenticated user and tenant.</p></aside>'
        ),
        "refs": [
            ("Model Context Protocol Specification", "https://modelcontextprotocol.io/specification/latest"),
            ("OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/"),
            ("NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"),
        ],
    },
    "jwt-vs-oauth-authentication-modern-web-apps": {
        "callout": "",
        "refs": [
            ("RFC 8707 — Resource Indicators for OAuth 2.0", "https://www.rfc-editor.org/rfc/rfc8707"),
            ("OWASP API Security Project", "https://owasp.org/API-Security/"),
            ("Google Identity OAuth 2.0 Protocols", "https://developers.google.com/identity/protocols/oauth2"),
        ],
    },
    "handle-mcp-server-failures-retries-customer-environments": {
        "callout": "",
        "refs": [
            ("Model Context Protocol Specification", "https://modelcontextprotocol.io/specification/latest"),
            ("OWASP API Security Project", "https://owasp.org/API-Security/"),
        ],
    },
    "how-to-create-high-converting-landing-page": {
        "callout": "",
        "refs": [
            ("Stripe Billing & Checkout Optimization", "https://docs.stripe.com/billing"),
            ("Bessemer Venture Partners Atlas", "https://www.bvp.com/atlas"),
        ],
    },
    "build-canary-deployment-process-customer-ai-agents": {
        "callout": "",
        "refs": [
            ("NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"),
            ("Anthropic Documentation", "https://docs.anthropic.com/"),
        ],
    },
    "deploy-ai-utility-grid-inspection-under-regulatory-constraints": {
        "callout": "",
        "refs": [
            ("NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"),
            ("CISA Secure Our World Guidance", "https://www.cisa.gov/secure-our-world"),
        ],
    },
    "implement-break-glass-access-production-ai-emergencies": {
        "callout": "",
        "refs": [
            ("NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"),
            ("OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/"),
        ],
    },
    "version-mcp-tools-without-breaking-customer-agents": {
        "callout": "",
        "refs": [
            ("Model Context Protocol Specification", "https://modelcontextprotocol.io/specification/latest"),
            ("MCP Authorization Specification", "https://modelcontextprotocol.io/specification/latest/basic/authorization"),
        ],
    },
}


def main():
    updated = 0
    for slug, cfg in ENHANCEMENTS.items():
        p = ARTICLES_DIR / f"{slug}.html"
        if not p.exists():
            continue
        raw = p.read_text(encoding="utf-8")

        # 1. Standardize canonical, og:url, and JSON-LD URLs to https://www.thinktechdaily.com/
        raw = raw.replace("https://thinktechdaily.com/", "https://www.thinktechdaily.com/")

        # 2. Update dateModified and article:modified_time to TODAY_ISO
        raw = re.sub(r'"dateModified"\s*:\s*"[^"]+"', f'"dateModified": "{TODAY_ISO}"', raw)
        if 'property="article:modified_time"' in raw:
            raw = re.sub(r'<meta property="article:modified_time" content="[^"]+"', f'<meta property="article:modified_time" content="{TODAY_ISO}"', raw)
        else:
            raw = raw.replace(
                '<meta property="article:section"',
                f'<meta property="article:modified_time" content="{TODAY_ISO}">\n  <meta property="article:section"',
            )

        # 3. Add visible Updated date in byline if not already shown
        if "article-updated-date" not in raw:
            raw = re.sub(
                r'(<div class="article-byline__meta">\s*<time datetime="([^"]+)">([^<]+)</time>)',
                rf'<div class="article-byline__meta">\n                <time datetime="\2">Published \3</time>\n                <span aria-hidden="true">•</span>\n                <time datetime="{TODAY_ISO}" class="article-updated-date">Updated {TODAY_DISP}</time>',
                raw,
                count=1,
            )

        # 4. Inject optional GSC query-gap callout before first <h2 if not already present
        if cfg["callout"] and 'id="' in cfg["callout"]:
            cid = re.search(r'id="([^"]+)"', cfg["callout"]).group(1)
            if cid not in raw:
                raw = raw.replace("<h2 ", cfg["callout"] + "\n<h2 ", 1)

        # 5. Add References & Official Documentation section if not present
        if 'id="references"' not in raw and cfg["refs"]:
            ref_lis = "\n".join(
                f'  <li><a href="{html_mod.escape(u)}" target="_blank" rel="noopener noreferrer">{html_mod.escape(lbl)}</a></li>'
                for lbl, u in cfg["refs"]
            )
            ref_block = f'\n<h2 id="references">References &amp; Official Documentation</h2>\n<ul>\n{ref_lis}\n</ul>\n'
            raw = raw.replace('<div class="article-tags">', ref_block + '<div class="article-tags">', 1)
            # Also add References to TOC if TOC exists
            if 'data-toc-link="references"' not in raw:
                raw = raw.replace(
                    '</ul>\n\n              <div class="article-share-box">',
                    '<li class="toc-item toc-item--h2"><a href="#references" data-toc-link="references">References &amp; Official Documentation</a></li>\n              </ul>\n\n              <div class="article-share-box">',
                )

        p.write_text(raw, encoding="utf-8")
        updated += 1

    print(f"Enhanced {updated} priority 2026-12-26 GSC articles.")


if __name__ == "__main__":
    main()
