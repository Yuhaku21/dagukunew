
        // CATEGORY FILTER
        const categoryButtons = document.querySelectorAll('.category-btn');
        const products = document.querySelectorAll('.product-item');
        const emptyState = document.getElementById('emptyState');

        let activeCategory = 'all';

        // UPDATE JUMLAH PRODUK
        function updateCounts() {

            const categories = ['all', 'joki', 'item', 'cloud', 'digital'];

            categories.forEach(category => {

                let count = 0;

                products.forEach(product => {

                    if (
                        category === 'all' ||
                        product.dataset.category === category
                    ) {
                        count++;
                    }

                });

                document.getElementById('count-' + category).textContent = count;

            });

        }

        // FILTER PRODUK
        function filterProducts() {

            let visible = 0;

            products.forEach(product => {

                const categoryMatch =
                    activeCategory === 'all' ||
                    product.dataset.category === activeCategory;

                product.style.display = categoryMatch ? '' : 'none';

                if (categoryMatch) visible++;

            });

            emptyState.style.display = visible === 0 ? 'block' : 'none';

        }

        // KLIK KATEGORI
        categoryButtons.forEach(button => {

            button.addEventListener('click', function () {

                categoryButtons.forEach(btn => btn.classList.remove('active'));

                this.classList.add('active');

                activeCategory = this.dataset.filter;

                filterProducts();

            });

        });

        // CEK TRANSAKSI
        document.getElementById('transactionForm').addEventListener('submit', function (e) {

            e.preventDefault();

            const code = document.getElementById('transactionCode').value.trim();

            if (!code) return;

            window.location.href =
                'cek-transaksi.html?kode=' + encodeURIComponent(code);

        });

        // INITIALIZE
        updateCounts();
        filterProducts();


        // =========================
        // DARK MODE SYSTEM
        // =========================

        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');

        // Baca tema yang tersimpan
        const savedTheme = localStorage.getItem('digistore-theme');

        // Terapkan tema
        function setTheme(theme) {

            document.body.classList.toggle(
                'dark-mode',
                theme === 'dark'
            );

            if (theme === 'dark') {

                themeIcon.className = 'bi bi-sun-fill';
                themeToggle.setAttribute(
                    'aria-label',
                    'Aktifkan light mode'
                );

            } else {

                themeIcon.className = 'bi bi-moon-stars-fill';
                themeToggle.setAttribute(
                    'aria-label',
                    'Aktifkan dark mode'
                );

            }

            localStorage.setItem('digistore-theme', theme);

        }

        // Tema awal
        setTheme(savedTheme || 'light');

        // Tombol pergantian tema
        themeToggle.addEventListener('click', function () {

            const isDark = document.body.classList.contains('dark-mode');

            setTheme(isDark ? 'light' : 'dark');

        });

