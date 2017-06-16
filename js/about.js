$(document).ready(function() {

	$(".post-content a").each(function() {
		$(this).attr("target", "_blank");
	});

	$("#skills dd").each(function() {	
		for (var i=0; i<10; i++) {
			$(this).append("<span class='dot'></span");
		}
	});

	setTimeout(function() {
		$("#skills dt").each(function() {
			var score = $(this).attr("data-score");
			var node = $(this).next().children().first();
			for (var i=0; i<score; i++) {
				setTimeout(function() {
					node.addClass("on");
					node = node.next();
				}, 150*i);

			}
		});
	}, 500);

});

	