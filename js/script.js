$(document).ready(function() {
    
    const slides = [
        { img: "./Image/img1.jpg", title: "First Slide Caption" },
        { img: "./Image/img2.jpg", title: "Second Slide Caption" },
        { img: "./Image/img3.jpg", title: "Third Slide Caption" }
    ];

    let currentIndex = 0;

    function updateSlide() {
        $("#sliderImg").fadeOut(150, function() {
            $(this).attr("src", slides[currentIndex].img).fadeIn(150);
        });
        $("#caption").text(slides[currentIndex].title);
    }

    $("#nextBtn").click(function() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlide();
    });

    $("#prevBtn").click(function() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlide();
    });
});
