$('#click').on('click', (e) => {
	const str = $(e.target).html();
	let num = parseInt(str);
	num++;
	
	$(e.target).html(`${num}`);
});