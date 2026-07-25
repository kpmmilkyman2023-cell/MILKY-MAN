//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-CdPAUMxG.js
var manifest = {
	"03c9d78a93da1955e8bd396130ff86095c572c229305f24132095cb811c3becf": {
		functionName: "getCmsContentFn_createServerFn_handler",
		importer: () => import("./_ssr/cms-fns-B2bSR99T.mjs")
	},
	"d41525fcf46ba2a748206a28f821b12b27d71315a680f8b3b37414f814b85fff": {
		functionName: "updateCmsContentFn_createServerFn_handler",
		importer: () => import("./_ssr/cms-fns-B2bSR99T.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
