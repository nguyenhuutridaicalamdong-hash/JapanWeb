document.addEventListener("DOMContentLoaded", () => {
    // 1. Hiệu ứng cuộn thanh điều hướng (Navbar)
    const navbar = document.querySelector(".luxury-navbar");
    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
        const currentScrollY = window.scrollY;
        
        // Ẩn thanh header khi cuộn xuống, hiện lại khi cuộn lên
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.classList.add("nav-hidden");
        } else {
            navbar.classList.remove("nav-hidden");
        }
        
        // Hiệu ứng đổi kiểu khi cuộn quá 50px
        if (currentScrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
        
        lastScrollY = currentScrollY;
    });

    // 2. Trình chọn Dropdown tùy chỉnh
    const selectTriggers = document.querySelectorAll(".custom-select-trigger");
    selectTriggers.forEach(trigger => {
        trigger.addEventListener("click", function(e) {
            e.stopPropagation();
            const parent = this.parentElement;
            const menu = parent.querySelector(".dropdown-menu-custom");
            
            // Đóng các dropdown khác
            document.querySelectorAll(".dropdown-menu-custom").forEach(m => {
                if (m !== menu) m.classList.remove("active");
            });

            menu.classList.toggle("active");
        });
    });

    // Xử lý khi chọn một mục trong Dropdown
    const dropdownItems = document.querySelectorAll(".dropdown-item-custom");
    dropdownItems.forEach(item => {
        item.addEventListener("click", function() {
            const dropdown = this.closest(".guest-picker-container") || this.closest(".form-group-custom");
            const trigger = dropdown.querySelector(".custom-select-trigger");
            const hiddenInput = dropdown.querySelector("input[type='hidden']");
            
            const selectedVal = this.dataset.value;
            const selectedText = this.innerText;

            trigger.innerHTML = `${selectedText} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>`;
            hiddenInput.value = selectedVal;
            
            this.parentElement.classList.remove("active");
        });
    });

    // Đóng dropdown khi click ra ngoài màn hình
    document.addEventListener("click", () => {
        document.querySelectorAll(".dropdown-menu-custom").forEach(m => m.classList.remove("active"));
    });

    // 3. Các nút chọn khung giờ phục vụ (Session)
    const sessionBtns = document.querySelectorAll(".session-btn");
    const selectedTimeInput = document.getElementById("SelectedTime");
    sessionBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            sessionBtns.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            selectedTimeInput.value = this.dataset.time;
        });
    });

    // 4. Hiệu ứng cuộn hiển thị phần tử (Scroll Reveal)
    const revealElements = document.querySelectorAll(".reveal");
    const revealOnScroll = () => {
        for (let i = 0; i < revealElements.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = revealElements[i].getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add("active");
            }
        }
    };
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Kiểm tra lần đầu khi tải trang

    // 5. Xử lý gửi biểu mẫu đặt bàn (Booking Form)
    const bookingForm = document.getElementById("bookingForm");
    const successModal = document.getElementById("successModal");
    const closeModalBtn = document.getElementById("closeModalBtn");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            // Xác thực thông tin đơn giản
            const name = document.getElementById("GuestName").value.trim();
            const phone = document.getElementById("GuestPhone").value.trim();
            const date = document.getElementById("BookingDate").value;
            const guests = document.getElementById("GuestCount").value;
            const time = selectedTimeInput.value;
            const area = document.getElementById("SeatingArea") ? document.getElementById("SeatingArea").value : "Sảnh chính (Hồ Koi)";

            if (!name || !phone || !date || !guests || !time) {
                alert("Xin vui lòng điền đầy đủ các thông tin đặt bàn.");
                return;
            }

            // Lưu đặt bàn vào localStorage để quản trị viên theo dõi
            const newBooking = {
                id: Date.now(),
                name: name,
                phone: phone,
                date: date,
                guests: guests,
                time: time,
                area: area,
                status: "Đang chờ"
            };
            const currentBookings = JSON.parse(localStorage.getItem("miyabi_bookings") || "[]");
            currentBookings.push(newBooking);
            localStorage.setItem("miyabi_bookings", JSON.stringify(currentBookings));

            // Điền dữ liệu vào bảng thông báo (Modal)
            document.getElementById("modalName").innerText = name;
            document.getElementById("modalDate").innerText = date;
            document.getElementById("modalTime").innerText = time;
            document.getElementById("modalGuests").innerText = guests + " khách";

            // Hiển thị hộp thoại thông báo thành công
            successModal.classList.add("active");

            // Thiết lập lại biểu mẫu (Reset)
            bookingForm.reset();
            // Đặt lại trạng thái ban đầu của các trình chọn tùy chỉnh (UI triggers)
            const guestTrigger = document.querySelector(".guest-picker-container .custom-select-trigger");
            guestTrigger.innerHTML = `Chọn số khách <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>`;
            document.getElementById("GuestCount").value = "";

            sessionBtns.forEach(b => b.classList.remove("active"));
            selectedTimeInput.value = "";
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            successModal.classList.remove("active");
        });
    }

    // 6. Xử lý biểu mẫu Đăng nhập & Đăng ký trên trang riêng
    const pageLoginForm = document.getElementById("pageLoginForm");
    const pageRegisterForm = document.getElementById("pageRegisterForm");

    // Kiểm tra trạng thái đăng nhập khi tải trang
    const loggedInUser = sessionStorage.getItem("loggedInUser");
    const guestActions = document.getElementById("nav-guest-actions");
    const userActions = document.getElementById("nav-user-actions");
    const usernameSpan = document.getElementById("nav-username");
    const adminBtn = document.getElementById("nav-admin-btn");

    if (loggedInUser) {
        if (guestActions) guestActions.style.setProperty("display", "none", "important");
        if (userActions) {
            userActions.style.setProperty("display", "flex", "important");
            if (usernameSpan) usernameSpan.innerText = loggedInUser;
            
            // Nếu tài khoản là admin, hiển thị nút Quản trị
            if (loggedInUser.toLowerCase() === "admin" && adminBtn) {
                adminBtn.style.setProperty("display", "inline-flex", "important");
            }
        }
    } else {
        if (guestActions) guestActions.style.setProperty("display", "flex", "important");
        if (userActions) userActions.style.setProperty("display", "none", "important");
        if (adminBtn) adminBtn.style.setProperty("display", "none", "important");
    }

    // Xử lý sự kiện nhấn nút Đăng xuất
    const logoutBtn = document.getElementById("nav-logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            sessionStorage.removeItem("loggedInUser");
            alert("Đã đăng xuất thành công!");
            window.location.href = "/";
        });
    }

    if (pageLoginForm) {
        pageLoginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const identifier = pageLoginForm.querySelector("input[type='text']").value.trim();
            // Lấy tên đại diện từ email hoặc số điện thoại
            const username = identifier.includes('@') ? identifier.split('@')[0] : identifier;
            
            // Lưu trạng thái đăng nhập vào Session
            sessionStorage.setItem("loggedInUser", username);
            
            alert("Đăng nhập thành công! Đang chuyển hướng về Trang chủ...");
            window.location.href = "/";
        });
    }

    if (pageRegisterForm) {
        pageRegisterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Đăng ký tài khoản thành công! Hãy đăng nhập để tiếp tục.");
            window.location.href = "/Home/Login";
        });
    }
});
