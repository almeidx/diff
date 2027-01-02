// The picker used to live at `/`, so links that preselect a package (`/?registry=npm&name=react`) still arrive there.
(function () {
	if (new URLSearchParams(location.search).has("registry")) {
		location.replace(`/compare${location.search}`);
	}
})();
