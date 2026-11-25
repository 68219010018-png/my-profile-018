/**
 * ==========================================================================
 * My Profile - Interactive Scripts
 * 1. Greeting System (ระบบทักทาย)
 * 2. Project Filter System (ระบบกรองผลงาน)
 * 3. Project Details Modal System (ระบบหน้าต่างแสดงรายละเอียดผลงาน)
 * ==========================================================================
 */

// ==========================================================================
// 1. ระบบทักทาย (Greeting System)
// ==========================================================================
const greetingBtn = document.getElementById('greetingBtn');
const greetingMessage = document.getElementById('greetingMessage');

if (greetingBtn && greetingMessage) {
    greetingBtn.addEventListener('click', function () {
        greetingMessage.textContent = 'สวัสดีครับ ยินดีที่ได้รู้จักครับ';
    });
}

// ==========================================================================
// 2. ระบบกรองผลงาน (Project Filter System)
// ==========================================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        // อัปเดตสถานะปุ่มที่ถูกเลือก (active)
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // ดึงค่าหมวดหมู่ที่ต้องการกรอง
        const filterValue = this.dataset.filter;

        // แสดงผลเฉพาะรายการที่ตรงกับหมวดหมู่ หรือแสดงทั้งหมดเมื่อเลือก "all"
        projectCards.forEach(card => {
            const cardCategory = card.dataset.category;

            if (filterValue === 'all' || cardCategory === filterValue) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ==========================================================================
// 3. ระบบแสดงรายละเอียดผลงาน (Project Details Modal System)
// ==========================================================================
const projectModal = document.getElementById('projectModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalImage = document.getElementById('modalImage');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');

/**
 * เปิดหน้าต่างแสดงรายละเอียดของผลงานที่เลือก
 * @param {HTMLElement} card - การ์ดผลงานที่ถูกคลิก
 */
function openModal(card) {
    if (!projectModal) return;

    const title = card.dataset.title;
    const categoryLabel = card.dataset.categoryLabel;
    const categoryClass = card.dataset.categoryClass;
    const imageSrc = card.dataset.image;
    const description = card.dataset.desc;

    // เติมข้อมูลลงในโมดัล
    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = description;
    if (modalImage) {
        modalImage.src = imageSrc;
        modalImage.alt = title;
    }
    if (modalTag) {
        modalTag.textContent = categoryLabel;
        modalTag.className = `project-tag ${categoryClass || ''}`;
    }

    // แสดงผลหน้าต่างโมดัลและล็อกการเลื่อนหน้าเว็บพื้นหลัง
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

/**
 * ปิดหน้าต่างแสดงรายละเอียดผลงาน
 */
function closeModal() {
    if (!projectModal) return;

    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// ผูกเหตุการณ์คลิกปุ่มดูรายละเอียดในแต่ละการ์ด
const detailButtons = document.querySelectorAll('.btn-details');
detailButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const card = this.closest('.project-card');
        if (card) {
            openModal(card);
        }
    });
});

// ปิดหน้าต่างเมื่อคลิกปุ่มปิด (x)
if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
}

// ปิดหน้าต่างเมื่อคลิกที่พื้นหลังสีดำ (Overlay)
if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
}

// ปิดหน้าต่างเมื่อกดปุ่ม Escape (Esc) บนแป้นพิมพ์
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
        closeModal();
    }
});
