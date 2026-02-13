/* ========================================
   BMW Configurator — Live Pricing Engine
   Handles: Color swap, wheel/interior select,
   package toggles, live price calculation
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ── State ──────────────────────────────────────
    const BASE_PRICE = 112900;

    const state = {
        color: { name: 'Alpine White', price: 0 },
        wheels: { name: '19" M Light Alloy', price: 0 },
        interior: { name: 'Black Merino Leather', price: 0 },
        packages: 0
    };

    // ── DOM References ─────────────────────────────
    const carImage = document.getElementById('configCarImage');
    const selectedColorName = document.getElementById('selectedColorName');
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const wheelOptions = document.querySelectorAll('#wheelOptions .option-item');
    const interiorOptions = document.querySelectorAll('#interiorOptions .option-item');
    const packageChecks = document.querySelectorAll('.package-check');

    // Summary DOM
    const sumColorName = document.getElementById('sumColorName');
    const sumColorPrice = document.getElementById('sumColorPrice');
    const sumWheelName = document.getElementById('sumWheelName');
    const sumWheelPrice = document.getElementById('sumWheelPrice');
    const sumInteriorName = document.getElementById('sumInteriorName');
    const sumInteriorPrice = document.getElementById('sumInteriorPrice');
    const sumPackagesPrice = document.getElementById('sumPackagesPrice');
    const totalPriceEl = document.getElementById('totalPrice');

    // ── Utility: Format currency ───────────────────
    const formatPrice = (num) => {
        return '$' + num.toLocaleString('en-US');
    };

    const formatOptionPrice = (num) => {
        return num === 0 ? 'Included' : '+ ' + formatPrice(num);
    };

    // ── Update total price ─────────────────────────
    const updateTotal = () => {
        const total = BASE_PRICE + state.color.price + state.wheels.price + state.interior.price + state.packages;
        totalPriceEl.textContent = formatPrice(total);

        // Animate the price change
        totalPriceEl.style.transform = 'scale(1.1)';
        totalPriceEl.style.transition = 'transform 0.2s ease';
        setTimeout(() => {
            totalPriceEl.style.transform = 'scale(1)';
        }, 200);
    };

    // ── Color Selection ────────────────────────────
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            // Update active state
            colorSwatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            // Get data
            const colorName = swatch.getAttribute('data-color');
            const colorPrice = parseInt(swatch.getAttribute('data-price')) || 0;
            const imgSrc = swatch.getAttribute('data-img');

            // Update state
            state.color.name = colorName;
            state.color.price = colorPrice;

            // Swap car image with fade
            if (carImage && imgSrc) {
                carImage.style.opacity = '0';
                setTimeout(() => {
                    carImage.src = imgSrc;
                    carImage.style.opacity = '1';
                }, 250);
            }

            // Update text
            if (selectedColorName) selectedColorName.textContent = colorName;
            if (sumColorName) sumColorName.textContent = colorName;
            if (sumColorPrice) sumColorPrice.textContent = formatOptionPrice(colorPrice);

            updateTotal();
        });
    });

    // ── Single-Select Option Handler ───────────────
    const setupSingleSelect = (options, stateKey, sumNameEl, sumPriceEl) => {
        options.forEach(item => {
            item.addEventListener('click', () => {
                // Deselect siblings
                options.forEach(opt => opt.classList.remove('selected'));
                item.classList.add('selected');

                // Get data
                const label = item.getAttribute('data-label');
                const price = parseInt(item.getAttribute('data-price')) || 0;

                // Update state
                state[stateKey].name = label;
                state[stateKey].price = price;

                // Update summary
                if (sumNameEl) sumNameEl.textContent = label;
                if (sumPriceEl) sumPriceEl.textContent = formatOptionPrice(price);

                updateTotal();
            });
        });
    };

    // Wheels
    setupSingleSelect(wheelOptions, 'wheels', sumWheelName, sumWheelPrice);

    // Interior
    setupSingleSelect(interiorOptions, 'interior', sumInteriorName, sumInteriorPrice);

    // ── Package Checkboxes ─────────────────────────
    packageChecks.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            // Calculate total packages price
            let packagesTotal = 0;
            packageChecks.forEach(cb => {
                if (cb.checked) {
                    packagesTotal += parseInt(cb.value) || 0;
                }
                // Toggle parent selected state
                const parentItem = cb.closest('.option-item');
                if (parentItem) {
                    if (cb.checked) {
                        parentItem.classList.add('selected');
                    } else {
                        parentItem.classList.remove('selected');
                    }
                }
            });

            state.packages = packagesTotal;
            if (sumPackagesPrice) sumPackagesPrice.textContent = packagesTotal === 0 ? '$0' : formatPrice(packagesTotal);

            updateTotal();
        });
    });

    // ── Initialize ─────────────────────────────────
    updateTotal();
});
