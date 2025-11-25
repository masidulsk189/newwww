// Demo handler to show that `name` attributes work.
document.addEventListener('DOMContentLoaded', function () {
	const form = document.getElementById('loginForm');
	if (!form) return;

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		// Access via FormData
		const fd = new FormData(form);
		console.log('FormData username:', fd.get('username'));
		console.log('FormData password:', fd.get('password'));

		// Access via form.elements[name]
		console.log('form.elements username:', form.elements['username']?.value);
		console.log('form.elements password:', form.elements['password']?.value);

		// Access via getElementsByName
		const byName = document.getElementsByName('username');
		if (byName.length) console.log('getElementsByName[0].value:', byName[0].value);

		// Simple user feedback
		alert('Check the console — form values were read using name attributes.');
	});
});
