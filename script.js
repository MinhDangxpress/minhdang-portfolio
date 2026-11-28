const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

  const slides = [
    {
      category: "MY APPROACH",
      quote: "“Hiểu sản phẩm.<br>Hiểu khách hàng.<br><strong>Kết nối đúng giải pháp.</strong>”",
      label: "IT SALES"
    },
    {
      category: "MY MINDSET",
      quote: "“Không chỉ bán sản phẩm.<br>Mà là hiểu vấn đề.<br><strong>Và mang đến giá trị thực tế.</strong>”",
      label: "CUSTOMER VALUE"
    },
    {
      category: "MY DIRECTION",
      quote: "“Không ngại thử thách.<br>Không ngừng học hỏi.<br><strong>Luôn tiến về phía trước.</strong>”",
      label: "GROWTH MINDSET"
    }
  ];

  let currentSlide = 0;
  let slideTimer;

  const category = document.getElementById("note-category");
  const number = document.getElementById("note-number");
  const quote = document.getElementById("note-quote");
  const label = document.getElementById("note-label");
  const dots = document.querySelectorAll(".note-dot");

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    const slide = slides[currentSlide];

    quote.classList.add("changing");

    setTimeout(() => {
      category.textContent = slide.category;
      number.textContent = `0${currentSlide + 1} / 03`;
      quote.innerHTML = slide.quote;
      label.textContent = slide.label;

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
      });

      quote.classList.remove("changing");
    }, 200);
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoSlide() {
    clearInterval(slideTimer);

    slideTimer = setInterval(() => {
      nextSlide();
    }, 4000);
  }

  // Nút mũi tên
  document.getElementById("note-next").addEventListener("click", () => {
    nextSlide();
    startAutoSlide();
  });

  document.getElementById("note-prev").addEventListener("click", () => {
    prevSlide();
    startAutoSlide();
  });

  // Nút dấu chấm
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slide));
      startAutoSlide();
    });
  });

  // Tự động chạy
  startAutoSlide();
