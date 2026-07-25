import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-CdPAUMxG.mjs";
import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cms-fns-DLQGejY1.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getCmsContentFn = createServerFn({ method: "GET" }).handler(createSsrRpc("03c9d78a93da1955e8bd396130ff86095c572c229305f24132095cb811c3becf"));
var updateCmsContentFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("d41525fcf46ba2a748206a28f821b12b27d71315a680f8b3b37414f814b85fff"));
//#endregion
export { updateCmsContentFn as n, getCmsContentFn as t };
