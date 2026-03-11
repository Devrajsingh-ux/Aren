import { t as createSubsystemLogger } from "./subsystem-B3yElbnr.js";
import { t as parseBooleanValue } from "./boolean-C7Ct_klp.js";
createSubsystemLogger("env");
function isTruthyEnvValue(value) {
	return parseBooleanValue(value) === true;
}
//#endregion
export { isTruthyEnvValue as t };
