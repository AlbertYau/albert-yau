$(document).ready(function() {
	$("#skills dd").each(function() {	
		for (var i=0; i<10; i++) {
			$(this).append("<span class='dot'></span");
		}
	});
	$("#skills dt").each(function() {
		var score = $(this).attr("data-score");
		var node = $(this).next().children().first();
		//$(this).append($(this).attr("data-score"));
		for (var i=0; i<score; i++) {
			node.addClass("on");
			node = node.next();
			//$(this).append("<span class='dot'></span");
		}
	});

});

	