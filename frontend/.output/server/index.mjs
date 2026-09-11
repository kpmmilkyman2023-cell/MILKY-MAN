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
	"/assets/about-CqyqpcXG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6f-J9dvzIYz6aLeZDOv6LbgS2P0jgk\"",
		"mtime": "2026-09-11T10:46:20.942Z",
		"size": 3951,
		"path": "../public/assets/about-CqyqpcXG.js"
	},
	"/assets/admin.categories-Bmx1isKm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16a2-N73X1OMIdNuAhCWaAZ5C9QaY47A\"",
		"mtime": "2026-09-11T10:46:20.943Z",
		"size": 5794,
		"path": "../public/assets/admin.categories-Bmx1isKm.js"
	},
	"/assets/admin.companies-4Py-UWiE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109d-Tlc+ohkltQwMz6Y18yyMH8X7UbY\"",
		"mtime": "2026-09-11T10:46:20.945Z",
		"size": 4253,
		"path": "../public/assets/admin.companies-4Py-UWiE.js"
	},
	"/assets/admin.dashboard-UOCo7zT7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21f1-8Oj+AMOOg/EPV5xqURqXjN0EpZ0\"",
		"mtime": "2026-09-11T10:46:20.946Z",
		"size": 8689,
		"path": "../public/assets/admin.dashboard-UOCo7zT7.js"
	},
	"/assets/admin.cms-BvLkWMHB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38ee-grMtSqoUgC1p2PI7v23I6XCUwxM\"",
		"mtime": "2026-09-11T10:46:20.944Z",
		"size": 14574,
		"path": "../public/assets/admin.cms-BvLkWMHB.js"
	},
	"/assets/admin.orders-Boi1AM_8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a68-1ZxUY9mrhd6Q3aHbvRwRSjZ/ItM\"",
		"mtime": "2026-09-11T10:46:20.949Z",
		"size": 6760,
		"path": "../public/assets/admin.orders-Boi1AM_8.js"
	},
	"/assets/admin.products-DoSaNV63.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2518-jCvGOiagymusz2Q0h2g1KJ64KeQ\"",
		"mtime": "2026-09-11T10:46:20.950Z",
		"size": 9496,
		"path": "../public/assets/admin.products-DoSaNV63.js"
	},
	"/assets/admin.reports-CgN-hGNd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c73-Cq8viJoMoDWI+hRWGlSPS842Acg\"",
		"mtime": "2026-09-11T10:46:20.962Z",
		"size": 11379,
		"path": "../public/assets/admin.reports-CgN-hGNd.js"
	},
	"/assets/admin.login-DOvcLeEi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"939-G1vQHfOnacbCBhtEeo++VvPzx6Y\"",
		"mtime": "2026-09-11T10:46:20.948Z",
		"size": 2361,
		"path": "../public/assets/admin.login-DOvcLeEi.js"
	},
	"/milky_man.jpeg": {
		"type": "image/jpeg",
		"etag": "\"7070-wSm9ZCcUNW5tzYbaHiMSwuMdbyw\"",
		"mtime": "2026-09-11T10:39:15.058Z",
		"size": 28784,
		"path": "../public/milky_man.jpeg"
	},
	"/assets/admin.settings-ATx7B9Hd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1225-l/QeJKcZ0c29FWjmGDmcTurWo3Y\"",
		"mtime": "2026-09-11T10:46:20.963Z",
		"size": 4645,
		"path": "../public/assets/admin.settings-ATx7B9Hd.js"
	},
	"/assets/auth-shell-CLz-Eyx5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7ec-mvFWi49uJlrsvL1YglrBaYoncxw\"",
		"mtime": "2026-09-11T10:46:20.966Z",
		"size": 2028,
		"path": "../public/assets/auth-shell-CLz-Eyx5.js"
	},
	"/assets/calendar-BMX9miWP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7-dtQBu6wVUPIhFh2UdxXb89d00KY\"",
		"mtime": "2026-09-11T10:46:20.983Z",
		"size": 247,
		"path": "../public/assets/calendar-BMX9miWP.js"
	},
	"/assets/api-client-eq_O7l_B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1214-5Rm85BEh16waWMW01LFyhStwUnQ\"",
		"mtime": "2026-09-11T10:46:20.964Z",
		"size": 4628,
		"path": "../public/assets/api-client-eq_O7l_B.js"
	},
	"/assets/circle-check-BsOXbkql.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8-80mP+TFR57S+uqvppleczwp5Y84\"",
		"mtime": "2026-09-11T10:46:21.016Z",
		"size": 168,
		"path": "../public/assets/circle-check-BsOXbkql.js"
	},
	"/assets/company.cart-BGaCRbo3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c5a-7LPmBitYOK4mQlW0Sotpg91C8f4\"",
		"mtime": "2026-09-11T10:46:21.034Z",
		"size": 11354,
		"path": "../public/assets/company.cart-BGaCRbo3.js"
	},
	"/assets/button-DV1zDFah.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16ad-Ywm9mYqGyzU0MEYXfbJbDK1YEy0\"",
		"mtime": "2026-09-11T10:46:20.970Z",
		"size": 5805,
		"path": "../public/assets/button-DV1zDFah.js"
	},
	"/assets/company.dashboard-I-E3RJpM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cdaa-yNmOziZWcAwjxLPX7F6h0S9OxF0\"",
		"mtime": "2026-09-11T10:46:21.036Z",
		"size": 52650,
		"path": "../public/assets/company.dashboard-I-E3RJpM.js"
	},
	"/assets/company.login-C7W0YHH_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf2-iou3yNWIHyXN4V5pwlbJcdOq6ug\"",
		"mtime": "2026-09-11T10:46:21.091Z",
		"size": 3058,
		"path": "../public/assets/company.login-C7W0YHH_.js"
	},
	"/assets/cms-fns-BkY6O_Og.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3466-euzkzkmoGJahyBtZfoRx3xWHqG8\"",
		"mtime": "2026-09-11T10:46:21.017Z",
		"size": 13414,
		"path": "../public/assets/cms-fns-BkY6O_Og.js"
	},
	"/assets/company.orders-Z4JQizxg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aa3-hSHloLf6GbA1HVIBVGiPABsvkyQ\"",
		"mtime": "2026-09-11T10:46:21.096Z",
		"size": 6819,
		"path": "../public/assets/company.orders-Z4JQizxg.js"
	},
	"/assets/company.order-history-ruFm3ncy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1575-5bAY8H3rmYjbGThUtbpeTncpZ5A\"",
		"mtime": "2026-09-11T10:46:21.095Z",
		"size": 5493,
		"path": "../public/assets/company.order-history-ruFm3ncy.js"
	},
	"/assets/company.notifications-CY-zAYn5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e3c-7XxCt6C4ljPIianLNRFlCl7CcCo\"",
		"mtime": "2026-09-11T10:46:21.093Z",
		"size": 3644,
		"path": "../public/assets/company.notifications-CY-zAYn5.js"
	},
	"/assets/BarChart-C_hm_I_a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a598-RGQgjGTDNJBt1syUJpid7iiuxKQ\"",
		"mtime": "2026-09-11T10:46:20.938Z",
		"size": 370072,
		"path": "../public/assets/BarChart-C_hm_I_a.js"
	},
	"/assets/company.products-CEjRFwjH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"261f-xIie0ep++5r73lzAj8lZf8F/kIg\"",
		"mtime": "2026-09-11T10:46:21.098Z",
		"size": 9759,
		"path": "../public/assets/company.products-CEjRFwjH.js"
	},
	"/hero_video.mp4": {
		"type": "video/mp4",
		"etag": "\"1f85b7-eOZDuNmJuPMGEN/Ad2QDSC6jvqM\"",
		"mtime": "2026-07-19T08:32:46.104Z",
		"size": 2065847,
		"path": "../public/hero_video.mp4"
	},
	"/assets/company.profile-C2VhzxYk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16a6-C09NsTxAZl6Ng/GHblMO7xMLblQ\"",
		"mtime": "2026-09-11T10:46:21.099Z",
		"size": 5798,
		"path": "../public/assets/company.profile-C2VhzxYk.js"
	},
	"/assets/company.register-Ckhz0u4V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11a7-+GrEQg45ggrIy2ZpfB7sWq3uBXI\"",
		"mtime": "2026-09-11T10:46:21.102Z",
		"size": 4519,
		"path": "../public/assets/company.register-Ckhz0u4V.js"
	},
	"/assets/contact-DMn4F2DN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1632-zxmejfLNbnTYfYnoRUaV/Ez6Bhs\"",
		"mtime": "2026-09-11T10:46:21.106Z",
		"size": 5682,
		"path": "../public/assets/contact-DMn4F2DN.js"
	},
	"/assets/company.settings-BG0wTTMC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"276a-Cgd50LvFrPsuR2msPMzhiweEkGo\"",
		"mtime": "2026-09-11T10:46:21.103Z",
		"size": 10090,
		"path": "../public/assets/company.settings-BG0wTTMC.js"
	},
	"/assets/dialog-CVrCw9a5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"81f-g8NPUGL8c81uvmRoIE+SQskxSF8\"",
		"mtime": "2026-09-11T10:46:21.109Z",
		"size": 2079,
		"path": "../public/assets/dialog-CVrCw9a5.js"
	},
	"/assets/dist-ihBNe6qA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"230-O71S9D3TE5xFsXPGEcg3DwzBSew\"",
		"mtime": "2026-09-11T10:46:21.110Z",
		"size": 560,
		"path": "../public/assets/dist-ihBNe6qA.js"
	},
	"/assets/dairy-products-CZIAocXG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b-8U1ecJaaI/BL4RPn9y/zMI7rWbg\"",
		"mtime": "2026-09-11T10:46:21.108Z",
		"size": 59,
		"path": "../public/assets/dairy-products-CZIAocXG.js"
	},
	"/assets/distributors-ZrV7WqWP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1564-90QRGAKY/l/L0BH5Y23w2KW3AN8\"",
		"mtime": "2026-09-11T10:46:21.111Z",
		"size": 5476,
		"path": "../public/assets/distributors-ZrV7WqWP.js"
	},
	"/assets/index.esm-Dfqc2XAy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6942-tqKf3Gi1I18enGjb3XXOWArIzB8\"",
		"mtime": "2026-09-11T10:46:21.114Z",
		"size": 26946,
		"path": "../public/assets/index.esm-Dfqc2XAy.js"
	},
	"/assets/input-DXwhhS9-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"246-4TI/VINBjWplH2Wc6D94Sv89zpU\"",
		"mtime": "2026-09-11T10:46:21.116Z",
		"size": 582,
		"path": "../public/assets/input-DXwhhS9-.js"
	},
	"/assets/indian-rupee-BfCm-SKb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119-U7RQAGbVnYDymvfrcw/aAxkws1w\"",
		"mtime": "2026-09-11T10:46:21.115Z",
		"size": 281,
		"path": "../public/assets/indian-rupee-BfCm-SKb.js"
	},
	"/assets/funnel-Bwk6dCjE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-UqzfR0OmlXW7qRZ0d2aY07ZwrRo\"",
		"mtime": "2026-09-11T10:46:21.113Z",
		"size": 246,
		"path": "../public/assets/funnel-Bwk6dCjE.js"
	},
	"/assets/invoice-modal-CKiOjL9R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"365a-UUVb5W+HeZLfURx+UsfFmMoA+dk\"",
		"mtime": "2026-09-11T10:46:21.117Z",
		"size": 13914,
		"path": "../public/assets/invoice-modal-CKiOjL9R.js"
	},
	"/assets/label-B36L_lzt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"245-XpOT2sX0tVk+1Kom3zgF6wCEVVE\"",
		"mtime": "2026-09-11T10:46:21.118Z",
		"size": 581,
		"path": "../public/assets/label-B36L_lzt.js"
	},
	"/assets/LineChart-DCdIiF_q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2abf-Hqiw6wHEF8KC+jKgq6S4/D97Zw4\"",
		"mtime": "2026-09-11T10:46:20.939Z",
		"size": 10943,
		"path": "../public/assets/LineChart-DCdIiF_q.js"
	},
	"/assets/map-pin-ubIXOEcv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9-TidnK7N9JA09MMArUmgrDoLYDFU\"",
		"mtime": "2026-09-11T10:46:21.121Z",
		"size": 249,
		"path": "../public/assets/map-pin-ubIXOEcv.js"
	},
	"/assets/leaf-Bt0WK3Iv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dc-jyhW/71+tt0WAcJfecazXV1lJ6o\"",
		"mtime": "2026-09-11T10:46:21.119Z",
		"size": 476,
		"path": "../public/assets/leaf-Bt0WK3Iv.js"
	},
	"/assets/mail-tFizmmE9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-Fu/94Lu9iOlzsi7T7ilouYfc9aI\"",
		"mtime": "2026-09-11T10:46:21.120Z",
		"size": 203,
		"path": "../public/assets/mail-tFizmmE9.js"
	},
	"/assets/index-DjqnyhzB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59730-sU/wh/KZP+g+jw/72lHxfcNLSGQ\"",
		"mtime": "2026-09-11T10:46:20.936Z",
		"size": 366384,
		"path": "../public/assets/index-DjqnyhzB.js"
	},
	"/assets/mock-data-BIx3K0IM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b4b-+Oqv+WcR8fph7HZ1a0Gq8SU2a8Y\"",
		"mtime": "2026-09-11T10:46:21.124Z",
		"size": 6987,
		"path": "../public/assets/mock-data-BIx3K0IM.js"
	},
	"/assets/milky-man-badge-CIJLQg4Z.png": {
		"type": "image/png",
		"etag": "\"a868d-TBz2QCx1C+MkN2o6uyHedXY1H1E\"",
		"mtime": "2026-09-11T10:46:21.251Z",
		"size": 689805,
		"path": "../public/assets/milky-man-badge-CIJLQg4Z.png"
	},
	"/assets/dairy-products-Dq6K-AiV.png": {
		"type": "image/png",
		"etag": "\"12c951-Ttbd5dajsXErWVtpe7P2lgJ67sQ\"",
		"mtime": "2026-09-11T10:46:21.249Z",
		"size": 1231185,
		"path": "../public/assets/dairy-products-Dq6K-AiV.png"
	},
	"/assets/milky-man-hero-Cj6XyPuO.png": {
		"type": "image/png",
		"etag": "\"11f7e3-jEDnz6AzD/HaPc5Xm5SD3cwCkLA\"",
		"mtime": "2026-09-11T10:46:21.256Z",
		"size": 1177571,
		"path": "../public/assets/milky-man-hero-Cj6XyPuO.png"
	},
	"/assets/navigation-S1pf-WYv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0eb-nyVQ2NVi6U5dTQ0Ry5M8/+GP11o\"",
		"mtime": "2026-09-11T10:46:21.126Z",
		"size": 123115,
		"path": "../public/assets/navigation-S1pf-WYv.js"
	},
	"/assets/plants-CiiWKcBY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1270-TuXv7v1IuJgHiBPYjlI3GE11s70\"",
		"mtime": "2026-09-11T10:46:21.183Z",
		"size": 4720,
		"path": "../public/assets/plants-CiiWKcBY.js"
	},
	"/assets/products-BYHs4Heg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1859-2HXYOoPW7PlsGamEUc1WN5SRZGU\"",
		"mtime": "2026-09-11T10:46:21.184Z",
		"size": 6233,
		"path": "../public/assets/products-BYHs4Heg.js"
	},
	"/assets/QueryClientProvider-PYVHEk5v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b717-LvBrqg1xCbTs0K4OrotqqZhjPQM\"",
		"mtime": "2026-09-11T10:46:20.940Z",
		"size": 46871,
		"path": "../public/assets/QueryClientProvider-PYVHEk5v.js"
	},
	"/assets/public-footer-Bf7jlVcS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ae5-/500Yqt1iYn0SKCNR/Q52TGB8v0\"",
		"mtime": "2026-09-11T10:46:21.185Z",
		"size": 10981,
		"path": "../public/assets/public-footer-Bf7jlVcS.js"
	},
	"/assets/save-C4pfzWv9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13d-dg9uxRUh04iHv59S/laaxIYDGH0\"",
		"mtime": "2026-09-11T10:46:21.192Z",
		"size": 317,
		"path": "../public/assets/save-C4pfzWv9.js"
	},
	"/assets/redirect-Dhm19zUi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f4-ePZWCXP5uehkmkGMkMl5xDch+/Y\"",
		"mtime": "2026-09-11T10:46:21.188Z",
		"size": 500,
		"path": "../public/assets/redirect-Dhm19zUi.js"
	},
	"/assets/search-Ce807bY_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-jz9hGFsnp7YIwWhffJiplqMs8/M\"",
		"mtime": "2026-09-11T10:46:21.192Z",
		"size": 164,
		"path": "../public/assets/search-Ce807bY_.js"
	},
	"/assets/routes-LKBfhwou.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a45-AS1I1PW/jXvYn5Amr7cyRzc0nk4\"",
		"mtime": "2026-09-11T10:46:21.189Z",
		"size": 6725,
		"path": "../public/assets/routes-LKBfhwou.js"
	},
	"/assets/shield-BR17F6dy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106-/ksxUzmCWOARwLoCY5W7fuJcd1c\"",
		"mtime": "2026-09-11T10:46:21.197Z",
		"size": 262,
		"path": "../public/assets/shield-BR17F6dy.js"
	},
	"/assets/shopping-bag-hYTOWAX-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a-IXOobzyc8FDw3Wlt6JtcpCRn6F4\"",
		"mtime": "2026-09-11T10:46:21.216Z",
		"size": 330,
		"path": "../public/assets/shopping-bag-hYTOWAX-.js"
	},
	"/assets/table-B8o4LMrd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"645-lf5fVP1ZzLUcKZpZDL7OwH0GYIQ\"",
		"mtime": "2026-09-11T10:46:21.219Z",
		"size": 1605,
		"path": "../public/assets/table-B8o4LMrd.js"
	},
	"/assets/square-pen-DHu8dQOR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ea-8M6AhHs2O+Xw57/d8ELR8r1Oopg\"",
		"mtime": "2026-09-11T10:46:21.218Z",
		"size": 746,
		"path": "../public/assets/square-pen-DHu8dQOR.js"
	},
	"/assets/styles-CKN8VxP5.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1c7c1-fOw0Kzkvlu1nt9UXdD9w9o5wyXI\"",
		"mtime": "2026-09-11T10:46:21.257Z",
		"size": 116673,
		"path": "../public/assets/styles-CKN8VxP5.css"
	},
	"/assets/textarea-BhQUsJDy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0-9QBY0AMUKKaUDvlsvJ5aANQERxc\"",
		"mtime": "2026-09-11T10:46:21.219Z",
		"size": 480,
		"path": "../public/assets/textarea-BhQUsJDy.js"
	},
	"/assets/sparkles-iUWzmhh1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-HJ9A/EpHCHEGGtI+n1MPxJTAvsA\"",
		"mtime": "2026-09-11T10:46:21.217Z",
		"size": 484,
		"path": "../public/assets/sparkles-iUWzmhh1.js"
	},
	"/assets/trending-up-V8x83o1m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-LWYZDNaVMv/SlHApXJ1mibDnCko\"",
		"mtime": "2026-09-11T10:46:21.224Z",
		"size": 165,
		"path": "../public/assets/trending-up-V8x83o1m.js"
	},
	"/assets/trash-2-D0KBreXw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13e-SLoA/fHDOTJyggINEj2NZ1FNQWQ\"",
		"mtime": "2026-09-11T10:46:21.221Z",
		"size": 318,
		"path": "../public/assets/trash-2-D0KBreXw.js"
	},
	"/assets/wallet-Ch13mDMx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2df-LPt73EMLBtfny1tYHCTUzGRFb+g\"",
		"mtime": "2026-09-11T10:46:21.228Z",
		"size": 735,
		"path": "../public/assets/wallet-Ch13mDMx.js"
	},
	"/assets/x-gFiZEXt_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17f-lB9baHVfKiAXRsXWNhBeSl11SHM\"",
		"mtime": "2026-09-11T10:46:21.229Z",
		"size": 383,
		"path": "../public/assets/x-gFiZEXt_.js"
	},
	"/assets/utils-D_CDj-o1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7e6-oufEiRqsIqKIS+Qt/jfhiYFRHyg\"",
		"mtime": "2026-09-11T10:46:21.227Z",
		"size": 63462,
		"path": "../public/assets/utils-D_CDj-o1.js"
	},
	"/assets/zod-DtyTewRB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14cb-ypW2nT0Z2B98cd8wMSSCnGBXxIc\"",
		"mtime": "2026-09-11T10:46:21.231Z",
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
