globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/about-Biy-oCud.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6f-fQpPN4NkG5tXI3llVj/2U1hs9Ds\"",
		"mtime": "2026-08-01T12:55:00.022Z",
		"size": 3951,
		"path": "../public/assets/about-Biy-oCud.js"
	},
	"/assets/admin.categories-DJGkym-r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1716-PvlAqce44RSAOgzAF1jJ0EcVOoQ\"",
		"mtime": "2026-08-01T12:55:00.024Z",
		"size": 5910,
		"path": "../public/assets/admin.categories-DJGkym-r.js"
	},
	"/assets/admin.cms-BwWsKeG6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38ee-FjZhcSNENf+6V2xDUbAQRz9XALM\"",
		"mtime": "2026-08-01T12:55:00.025Z",
		"size": 14574,
		"path": "../public/assets/admin.cms-BwWsKeG6.js"
	},
	"/assets/admin.login-BgRBTkz1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"939-tIFpQuhI01Nhu617KOPdKhTNbYU\"",
		"mtime": "2026-08-01T12:55:00.028Z",
		"size": 2361,
		"path": "../public/assets/admin.login-BgRBTkz1.js"
	},
	"/assets/admin.orders-g5wxs7Ok.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9f-RKhEhQKsV+pwacvdJCFVv3TcnYs\"",
		"mtime": "2026-08-01T12:55:00.029Z",
		"size": 3999,
		"path": "../public/assets/admin.orders-g5wxs7Ok.js"
	},
	"/assets/admin.companies-4Hae_4GC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1d-z/uoMWIcQnwJLT3JsX4Ze1uc/rs\"",
		"mtime": "2026-08-01T12:55:00.026Z",
		"size": 3869,
		"path": "../public/assets/admin.companies-4Hae_4GC.js"
	},
	"/assets/admin.dashboard-FNvK9KO2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fe2-YrdqDaH8qIwPhsPqTCs8hoEsakc\"",
		"mtime": "2026-08-01T12:55:00.027Z",
		"size": 8162,
		"path": "../public/assets/admin.dashboard-FNvK9KO2.js"
	},
	"/assets/admin.products-CxRWoE-e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24a4-5HpyEPEJ8whJri1bE8R1VaUNSx0\"",
		"mtime": "2026-08-01T12:55:00.030Z",
		"size": 9380,
		"path": "../public/assets/admin.products-CxRWoE-e.js"
	},
	"/assets/admin.reports-B8kA2lav.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"212b-leBRJ/kwK0SeF1v4GoIkLSgsXEs\"",
		"mtime": "2026-08-01T12:55:00.031Z",
		"size": 8491,
		"path": "../public/assets/admin.reports-B8kA2lav.js"
	},
	"/assets/admin.settings-CzTUYXsA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1225-RKbx7TZFeEpUycbyrqx1yNAGOEI\"",
		"mtime": "2026-08-01T12:55:00.032Z",
		"size": 4645,
		"path": "../public/assets/admin.settings-CzTUYXsA.js"
	},
	"/assets/api-client-eq_O7l_B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1214-5Rm85BEh16waWMW01LFyhStwUnQ\"",
		"mtime": "2026-08-01T12:55:00.034Z",
		"size": 4628,
		"path": "../public/assets/api-client-eq_O7l_B.js"
	},
	"/assets/auth-shell-CLz-Eyx5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7ec-mvFWi49uJlrsvL1YglrBaYoncxw\"",
		"mtime": "2026-08-01T12:55:00.035Z",
		"size": 2028,
		"path": "../public/assets/auth-shell-CLz-Eyx5.js"
	},
	"/assets/button-DV1zDFah.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16ad-Ywm9mYqGyzU0MEYXfbJbDK1YEy0\"",
		"mtime": "2026-08-01T12:55:00.036Z",
		"size": 5805,
		"path": "../public/assets/button-DV1zDFah.js"
	},
	"/assets/calendar-BMX9miWP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7-dtQBu6wVUPIhFh2UdxXb89d00KY\"",
		"mtime": "2026-08-01T12:55:00.037Z",
		"size": 247,
		"path": "../public/assets/calendar-BMX9miWP.js"
	},
	"/assets/circle-check-BsOXbkql.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8-80mP+TFR57S+uqvppleczwp5Y84\"",
		"mtime": "2026-08-01T12:55:00.038Z",
		"size": 168,
		"path": "../public/assets/circle-check-BsOXbkql.js"
	},
	"/assets/company.cart-BgpxpEKQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c5a-daX5CEQYSH2gu9GKwZU37Q1RHiI\"",
		"mtime": "2026-08-01T12:55:00.041Z",
		"size": 11354,
		"path": "../public/assets/company.cart-BgpxpEKQ.js"
	},
	"/assets/cms-fns-BkY6O_Og.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3466-euzkzkmoGJahyBtZfoRx3xWHqG8\"",
		"mtime": "2026-08-01T12:55:00.039Z",
		"size": 13414,
		"path": "../public/assets/cms-fns-BkY6O_Og.js"
	},
	"/assets/company.login-BGlBNZBs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf2-TvyTzMyFg5soNxLz928TV1Lzwg4\"",
		"mtime": "2026-08-01T12:55:00.043Z",
		"size": 3058,
		"path": "../public/assets/company.login-BGlBNZBs.js"
	},
	"/assets/company.dashboard-CbmuqonF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cdb6-qTm9DT1w+F9uL6IE01vGwHJCrDM\"",
		"mtime": "2026-08-01T12:55:00.042Z",
		"size": 52662,
		"path": "../public/assets/company.dashboard-CbmuqonF.js"
	},
	"/assets/company.notifications-CpYGVwy7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e3c-09Zr5DH1VI9wfopVJTJekbEKKuQ\"",
		"mtime": "2026-08-01T12:55:00.045Z",
		"size": 3644,
		"path": "../public/assets/company.notifications-CpYGVwy7.js"
	},
	"/assets/company.order-history-DNmnH-Dd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1575-KIY8VwI3ZZKQM8M8R0XDTRzvE8E\"",
		"mtime": "2026-08-01T12:55:00.046Z",
		"size": 5493,
		"path": "../public/assets/company.order-history-DNmnH-Dd.js"
	},
	"/assets/company.orders-sJ76Bibc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14d9-hX8V7PoV9cvIuy5CNsojEncJLws\"",
		"mtime": "2026-08-01T12:55:00.048Z",
		"size": 5337,
		"path": "../public/assets/company.orders-sJ76Bibc.js"
	},
	"/assets/company.products-B8XcVTpm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25ce-UlGZLnFWnlH28UGkyKrqU/DfhkQ\"",
		"mtime": "2026-08-01T12:55:00.049Z",
		"size": 9678,
		"path": "../public/assets/company.products-B8XcVTpm.js"
	},
	"/assets/BarChart-C_hm_I_a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a598-RGQgjGTDNJBt1syUJpid7iiuxKQ\"",
		"mtime": "2026-08-01T12:55:00.018Z",
		"size": 370072,
		"path": "../public/assets/BarChart-C_hm_I_a.js"
	},
	"/hero_video.mp4": {
		"type": "video/mp4",
		"etag": "\"1f85b7-eOZDuNmJuPMGEN/Ad2QDSC6jvqM\"",
		"mtime": "2026-07-19T08:32:46.104Z",
		"size": 2065847,
		"path": "../public/hero_video.mp4"
	},
	"/assets/company.profile-CVIn1-Ry.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16a6-OrDnXhBRVHTzu7XfkDqPhS62tW0\"",
		"mtime": "2026-08-01T12:55:00.050Z",
		"size": 5798,
		"path": "../public/assets/company.profile-CVIn1-Ry.js"
	},
	"/assets/company.register-Ce2s7jOr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11a7-+EFkMLWaqpiUWkSiMboKCfIjIJ8\"",
		"mtime": "2026-08-01T12:55:00.051Z",
		"size": 4519,
		"path": "../public/assets/company.register-Ce2s7jOr.js"
	},
	"/assets/company.settings-Ddj7nFhA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"276a-mbvSgrb4I/P+zZWXNXClBJTvo3I\"",
		"mtime": "2026-08-01T12:55:00.052Z",
		"size": 10090,
		"path": "../public/assets/company.settings-Ddj7nFhA.js"
	},
	"/assets/contact-CaYxKb6P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"152c-hwljhy70fZXhwQpnKasPVjf6n4s\"",
		"mtime": "2026-08-01T12:55:00.054Z",
		"size": 5420,
		"path": "../public/assets/contact-CaYxKb6P.js"
	},
	"/assets/dairy-products-CZIAocXG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b-8U1ecJaaI/BL4RPn9y/zMI7rWbg\"",
		"mtime": "2026-08-01T12:55:00.055Z",
		"size": 59,
		"path": "../public/assets/dairy-products-CZIAocXG.js"
	},
	"/assets/dialog-D1v3yqOp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"807-GySUuwwBrpkDzm+M1lQ4bxRWxEY\"",
		"mtime": "2026-08-01T12:55:00.056Z",
		"size": 2055,
		"path": "../public/assets/dialog-D1v3yqOp.js"
	},
	"/assets/dist-ihBNe6qA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"230-O71S9D3TE5xFsXPGEcg3DwzBSew\"",
		"mtime": "2026-08-01T12:55:00.057Z",
		"size": 560,
		"path": "../public/assets/dist-ihBNe6qA.js"
	},
	"/assets/distributors-BcK8UuBL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1429-kDxiRbpIFDW2kpIDxRixj2BVIxY\"",
		"mtime": "2026-08-01T12:55:00.058Z",
		"size": 5161,
		"path": "../public/assets/distributors-BcK8UuBL.js"
	},
	"/assets/funnel-Bwk6dCjE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-UqzfR0OmlXW7qRZ0d2aY07ZwrRo\"",
		"mtime": "2026-08-01T12:55:00.060Z",
		"size": 246,
		"path": "../public/assets/funnel-Bwk6dCjE.js"
	},
	"/assets/index.esm-Dfqc2XAy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6942-tqKf3Gi1I18enGjb3XXOWArIzB8\"",
		"mtime": "2026-08-01T12:55:00.061Z",
		"size": 26946,
		"path": "../public/assets/index.esm-Dfqc2XAy.js"
	},
	"/assets/indian-rupee-BfCm-SKb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119-U7RQAGbVnYDymvfrcw/aAxkws1w\"",
		"mtime": "2026-08-01T12:55:00.062Z",
		"size": 281,
		"path": "../public/assets/indian-rupee-BfCm-SKb.js"
	},
	"/assets/input-DXwhhS9-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"246-4TI/VINBjWplH2Wc6D94Sv89zpU\"",
		"mtime": "2026-08-01T12:55:00.063Z",
		"size": 582,
		"path": "../public/assets/input-DXwhhS9-.js"
	},
	"/assets/label-B36L_lzt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"245-XpOT2sX0tVk+1Kom3zgF6wCEVVE\"",
		"mtime": "2026-08-01T12:55:00.064Z",
		"size": 581,
		"path": "../public/assets/label-B36L_lzt.js"
	},
	"/assets/leaf-Bt0WK3Iv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dc-jyhW/71+tt0WAcJfecazXV1lJ6o\"",
		"mtime": "2026-08-01T12:55:00.064Z",
		"size": 476,
		"path": "../public/assets/leaf-Bt0WK3Iv.js"
	},
	"/assets/LineChart-DCdIiF_q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2abf-Hqiw6wHEF8KC+jKgq6S4/D97Zw4\"",
		"mtime": "2026-08-01T12:55:00.020Z",
		"size": 10943,
		"path": "../public/assets/LineChart-DCdIiF_q.js"
	},
	"/assets/mail-tFizmmE9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-Fu/94Lu9iOlzsi7T7ilouYfc9aI\"",
		"mtime": "2026-08-01T12:55:00.066Z",
		"size": 203,
		"path": "../public/assets/mail-tFizmmE9.js"
	},
	"/assets/mock-data-BIx3K0IM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b4b-+Oqv+WcR8fph7HZ1a0Gq8SU2a8Y\"",
		"mtime": "2026-08-01T12:55:00.067Z",
		"size": 6987,
		"path": "../public/assets/mock-data-BIx3K0IM.js"
	},
	"/assets/map-pin-ubIXOEcv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9-TidnK7N9JA09MMArUmgrDoLYDFU\"",
		"mtime": "2026-08-01T12:55:00.066Z",
		"size": 249,
		"path": "../public/assets/map-pin-ubIXOEcv.js"
	},
	"/assets/plants-CUHdQS8y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1270-1tq20Z19TuHY55+ssJ8lTABNOk0\"",
		"mtime": "2026-08-01T12:55:00.069Z",
		"size": 4720,
		"path": "../public/assets/plants-CUHdQS8y.js"
	},
	"/assets/navigation-ClrCzHJP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cf28-2hFPckC8awMe02Dg68kHbUu1u4A\"",
		"mtime": "2026-08-01T12:55:00.068Z",
		"size": 118568,
		"path": "../public/assets/navigation-ClrCzHJP.js"
	},
	"/assets/products-Ck4Xwc35.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1801-JfUZdFfETShB5iHtpY2sTbZbFEk\"",
		"mtime": "2026-08-01T12:55:00.071Z",
		"size": 6145,
		"path": "../public/assets/products-Ck4Xwc35.js"
	},
	"/assets/index-b0H-d8I9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59707-2ZlclsSME6A5EV/hfWpn/l+rq8w\"",
		"mtime": "2026-08-01T12:55:00.016Z",
		"size": 366343,
		"path": "../public/assets/index-b0H-d8I9.js"
	},
	"/assets/milky-man-hero-Cj6XyPuO.png": {
		"type": "image/png",
		"etag": "\"11f7e3-jEDnz6AzD/HaPc5Xm5SD3cwCkLA\"",
		"mtime": "2026-08-01T12:55:00.095Z",
		"size": 1177571,
		"path": "../public/assets/milky-man-hero-Cj6XyPuO.png"
	},
	"/assets/dairy-products-Dq6K-AiV.png": {
		"type": "image/png",
		"etag": "\"12c951-Ttbd5dajsXErWVtpe7P2lgJ67sQ\"",
		"mtime": "2026-08-01T12:55:00.093Z",
		"size": 1231185,
		"path": "../public/assets/dairy-products-Dq6K-AiV.png"
	},
	"/assets/public-footer-BPYP5J_i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20a4-2TT92BvDj1A7RY+h7AgB+Lt+rY4\"",
		"mtime": "2026-08-01T12:55:00.072Z",
		"size": 8356,
		"path": "../public/assets/public-footer-BPYP5J_i.js"
	},
	"/assets/QueryClientProvider-PYVHEk5v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b717-LvBrqg1xCbTs0K4OrotqqZhjPQM\"",
		"mtime": "2026-08-01T12:55:00.021Z",
		"size": 46871,
		"path": "../public/assets/QueryClientProvider-PYVHEk5v.js"
	},
	"/assets/redirect-Dhm19zUi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f4-ePZWCXP5uehkmkGMkMl5xDch+/Y\"",
		"mtime": "2026-08-01T12:55:00.074Z",
		"size": 500,
		"path": "../public/assets/redirect-Dhm19zUi.js"
	},
	"/assets/routes-00dr37HI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a45-v1+/vMkOQ5wpLLA3h8PXsIbSGEs\"",
		"mtime": "2026-08-01T12:55:00.075Z",
		"size": 6725,
		"path": "../public/assets/routes-00dr37HI.js"
	},
	"/assets/save-C4pfzWv9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13d-dg9uxRUh04iHv59S/laaxIYDGH0\"",
		"mtime": "2026-08-01T12:55:00.077Z",
		"size": 317,
		"path": "../public/assets/save-C4pfzWv9.js"
	},
	"/assets/shield-BR17F6dy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106-/ksxUzmCWOARwLoCY5W7fuJcd1c\"",
		"mtime": "2026-08-01T12:55:00.079Z",
		"size": 262,
		"path": "../public/assets/shield-BR17F6dy.js"
	},
	"/assets/search-Ce807bY_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-jz9hGFsnp7YIwWhffJiplqMs8/M\"",
		"mtime": "2026-08-01T12:55:00.078Z",
		"size": 164,
		"path": "../public/assets/search-Ce807bY_.js"
	},
	"/assets/shopping-cart-CSVFFuGz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11a-u02/s7GGcjwFYPJKrxYbzEqPFoU\"",
		"mtime": "2026-08-01T12:55:00.081Z",
		"size": 282,
		"path": "../public/assets/shopping-cart-CSVFFuGz.js"
	},
	"/assets/shopping-bag-hYTOWAX-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a-IXOobzyc8FDw3Wlt6JtcpCRn6F4\"",
		"mtime": "2026-08-01T12:55:00.080Z",
		"size": 330,
		"path": "../public/assets/shopping-bag-hYTOWAX-.js"
	},
	"/assets/sparkles-iUWzmhh1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-HJ9A/EpHCHEGGtI+n1MPxJTAvsA\"",
		"mtime": "2026-08-01T12:55:00.082Z",
		"size": 484,
		"path": "../public/assets/sparkles-iUWzmhh1.js"
	},
	"/assets/square-pen-DHu8dQOR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ea-8M6AhHs2O+Xw57/d8ELR8r1Oopg\"",
		"mtime": "2026-08-01T12:55:00.083Z",
		"size": 746,
		"path": "../public/assets/square-pen-DHu8dQOR.js"
	},
	"/assets/styles-9u2jO5jG.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a815-jhiFTi0oji1pMAmEKvyc0O29NAU\"",
		"mtime": "2026-08-01T12:55:00.096Z",
		"size": 108565,
		"path": "../public/assets/styles-9u2jO5jG.css"
	},
	"/assets/table-B8o4LMrd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"645-lf5fVP1ZzLUcKZpZDL7OwH0GYIQ\"",
		"mtime": "2026-08-01T12:55:00.084Z",
		"size": 1605,
		"path": "../public/assets/table-B8o4LMrd.js"
	},
	"/assets/textarea-BhQUsJDy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0-9QBY0AMUKKaUDvlsvJ5aANQERxc\"",
		"mtime": "2026-08-01T12:55:00.084Z",
		"size": 480,
		"path": "../public/assets/textarea-BhQUsJDy.js"
	},
	"/assets/trending-up-V8x83o1m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-LWYZDNaVMv/SlHApXJ1mibDnCko\"",
		"mtime": "2026-08-01T12:55:00.086Z",
		"size": 165,
		"path": "../public/assets/trending-up-V8x83o1m.js"
	},
	"/assets/trash-2-D0KBreXw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13e-SLoA/fHDOTJyggINEj2NZ1FNQWQ\"",
		"mtime": "2026-08-01T12:55:00.085Z",
		"size": 318,
		"path": "../public/assets/trash-2-D0KBreXw.js"
	},
	"/assets/utils-D_CDj-o1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7e6-oufEiRqsIqKIS+Qt/jfhiYFRHyg\"",
		"mtime": "2026-08-01T12:55:00.088Z",
		"size": 63462,
		"path": "../public/assets/utils-D_CDj-o1.js"
	},
	"/assets/wallet-Ch13mDMx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2df-LPt73EMLBtfny1tYHCTUzGRFb+g\"",
		"mtime": "2026-08-01T12:55:00.089Z",
		"size": 735,
		"path": "../public/assets/wallet-Ch13mDMx.js"
	},
	"/assets/zod-DtyTewRB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14cb-ypW2nT0Z2B98cd8wMSSCnGBXxIc\"",
		"mtime": "2026-08-01T12:55:00.091Z",
		"size": 5323,
		"path": "../public/assets/zod-DtyTewRB.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_6_KBTH = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_6_KBTH
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
