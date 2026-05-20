/**
 * Disney+ OTP Real-time Flow - Core Application Logic
 * Developed by Senior Developer & UX/UI Designer
 */

document.addEventListener('DOMContentLoaded', () => {
    // === Application States ===
    const state = {
        currentStep: 1,
        selectedDevice: '', // เริ่มต้นแบบไม่มีการเลือกเพื่อใช้คำถามปลายเปิด
        phoneNumber: '',
        otpNumber: '',
        selectedProfile: 'โปรไฟล์ที่ 5',
        pinCode: '1234',
        rulesCopied: false,
        
        // Timers
        sessionSeconds: 0,
        sessionTimerInterval: null,
        otpSeconds: 120,
        otpTimerInterval: null,
        
        // Settings
        soundEnabled: true,
        history: []
    };

    // === Audio Synthesis (Web Audio API) ===
    // สร้างเสียงสังเคราะห์พรีเมียมได้เองโดยไม่ต้องใช้ไฟล์เสียงภายนอก
    let audioCtx = null;

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    function playSound(type) {
        if (!state.soundEnabled) return;
        
        try {
            initAudio();
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);

            const now = audioCtx.currentTime;

            if (type === 'click') {
                // เสียงคลิกสั้นๆ เร็วๆ (High-frequency click)
                osc.type = 'sine';
                osc.frequency.setValueAtTime(1200, now);
                osc.frequency.exponentialRampToValueAtTime(600, now + 0.05);
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
                osc.start(now);
                osc.stop(now + 0.05);
            } else if (type === 'copy') {
                // เสียงคัดลอกสำเร็จ ไพเราะยกเสียงสูง (Short pleasant chirp)
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.setValueAtTime(900, now + 0.08);
                gain.gain.setValueAtTime(0.12, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                osc.start(now);
                osc.stop(now + 0.2);
            } else if (type === 'warning') {
                // เสียงเตือนกริ่งต่ำ สองจังหวะ (Buzzer alarm warning)
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(150, now);
                osc.frequency.setValueAtTime(130, now + 0.12);
                gain.gain.setValueAtTime(0.1, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
                osc.start(now);
                osc.stop(now + 0.25);
            } else if (type === 'unlocked') {
                // เสียงเปิดล็อกสเตปถัดไป (Rising scale effect)
                osc.type = 'sine';
                osc.frequency.setValueAtTime(300, now);
                osc.frequency.exponentialRampToValueAtTime(1200, now + 0.25);
                gain.gain.setValueAtTime(0.07, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
                osc.start(now);
                osc.stop(now + 0.25);
            } else if (type === 'complete') {
                // เสียงฉลองเสร็จงาน (Glissando arpeggio C major)
                const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
                notes.forEach((freq, idx) => {
                    const oscNode = audioCtx.createOscillator();
                    const gainNode = audioCtx.createGain();
                    oscNode.connect(gainNode);
                    gainNode.connect(audioCtx.destination);
                    
                    oscNode.type = 'sine';
                    oscNode.frequency.setValueAtTime(freq, now + idx * 0.06);
                    gainNode.gain.setValueAtTime(0.08, now + idx * 0.06);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.3);
                    
                    oscNode.start(now + idx * 0.06);
                    oscNode.stop(now + idx * 0.06 + 0.3);
                });
            }
        } catch (e) {
            console.error("Web Audio API error: ", e);
        }
    }

    // === DOM Selectors ===
    const dom = {
        sessionTimer: document.getElementById('session-timer'),
        speedStatusText: document.getElementById('speed-status-text'),
        speedBarFill: document.getElementById('speed-bar-fill'),
        audioToggleBtn: document.getElementById('audio-toggle-btn'),
        audioToggleStatus: document.getElementById('audio-toggle-status'),
        
        // Navigation Steps
        stepNavs: [
            document.getElementById('step-nav-1'),
            document.getElementById('step-nav-2'),
            document.getElementById('step-nav-3'),
            document.getElementById('step-nav-4')
        ],
        progressLineFill: document.getElementById('progress-line-fill'),
        
        // Panes
        panes: [
            document.getElementById('pane-step-1'),
            document.getElementById('pane-step-2'),
            document.getElementById('pane-step-3'),
            document.getElementById('pane-step-4')
        ],
        
        // Step 1 Device elements
        deviceBtns: document.querySelectorAll('.quick-option-btn[data-device]'),
        scriptText1: document.getElementById('script-text-1'),
        btnCopy1: document.getElementById('btn-copy-1'),
        
        // Step 2 Phone elements
        inputPhone: document.getElementById('input-phone'),
        scriptText2: document.getElementById('script-text-2'),
        btnCopyScript2: document.getElementById('btn-copy-script-2'),
        btnCopyPhone2: document.getElementById('btn-copy-phone-2'),
        btnNext2: document.getElementById('btn-next-2'),
        
        // Step 3 OTP elements
        btnCopyWaitOtp: document.getElementById('btn-copy-wait-otp'),
        scriptText3: document.getElementById('script-text-3'),
        inputOtp: document.getElementById('input-otp'),
        otpTimerBox: document.getElementById('otp-timer-box'),
        otpCountdown: document.getElementById('otp-countdown'),
        btnCopyOtpVal: document.getElementById('btn-copy-otp-val'),
        btnNext3: document.getElementById('btn-next-3'),
        
        // Step 4 Rules elements
        selectProfile: document.getElementById('select-profile'),
        inputPin: document.getElementById('input-pin'),
        btnRandomPin: document.getElementById('btn-random-pin'),
        scriptText4: document.getElementById('script-text-4'),
        btnCopyRules: document.getElementById('btn-copy-rules'),
        btnCompleteTask: document.getElementById('btn-complete-task'),
        
        // Generic Next/Back buttons inside panes
        btnNexts: document.querySelectorAll('.btn-next-step'),
        btnBacks: document.querySelectorAll('.btn-back-step'),
        
        // History elements
        historyCounter: document.getElementById('history-counter'),
        historyListBox: document.getElementById('history-list-box')
    };

    // === Timer Real-time Systems ===
    function startSessionTimer() {
        clearInterval(state.sessionTimerInterval);
        state.sessionSeconds = 0;
        dom.sessionTimer.textContent = "00:00";
        dom.sessionTimer.className = "timer-value";
        
        state.sessionTimerInterval = setInterval(() => {
            state.sessionSeconds++;
            const mins = Math.floor(state.sessionSeconds / 60);
            const secs = state.sessionSeconds % 60;
            const timeString = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            dom.sessionTimer.textContent = timeString;
            
            // ปรับสีสถานะตามเวลา (ความเร็วในการทำงาน)
            if (state.sessionSeconds < 120) {
                // เร็วมาก (ต่ำกว่า 2 นาที)
                dom.speedStatusText.textContent = "เร็วมาก 🔥";
                dom.speedStatusText.style.color = "var(--status-success)";
                dom.speedBarFill.style.width = "100%";
                dom.speedBarFill.style.backgroundColor = "var(--status-success)";
                dom.sessionTimer.className = "timer-value";
            } else if (state.sessionSeconds < 240) {
                // ปกติ (2 - 4 นาที)
                dom.speedStatusText.textContent = "ปานกลาง ⚡";
                dom.speedStatusText.style.color = "var(--status-pending)";
                dom.speedBarFill.style.width = "60%";
                dom.speedBarFill.style.backgroundColor = "var(--status-pending)";
                dom.sessionTimer.className = "timer-value warning";
            } else {
                // ช้ามาก (เกิน 4 นาที)
                dom.speedStatusText.textContent = "ช้ามาก/วิกฤต 🚨";
                dom.speedStatusText.style.color = "var(--status-danger)";
                dom.speedBarFill.style.width = "20%";
                dom.speedBarFill.style.backgroundColor = "var(--status-danger)";
                dom.sessionTimer.className = "timer-value danger";
            }
        }, 1000);
    }

    function stopSessionTimer() {
        clearInterval(state.sessionTimerInterval);
    }

    // OTP Countdown Timer
    function startOtpCountdown() {
        clearInterval(state.otpTimerInterval);
        state.otpSeconds = 120;
        dom.otpTimerBox.style.display = "block";
        dom.otpCountdown.textContent = state.otpSeconds;
        
        state.otpTimerInterval = setInterval(() => {
            state.otpSeconds--;
            dom.otpCountdown.textContent = state.otpSeconds;
            
            if (state.otpSeconds <= 30) {
                dom.otpTimerBox.style.color = "var(--status-danger)";
                dom.otpTimerBox.style.animation = "textFlash 0.5s infinite alternate";
            } else {
                dom.otpTimerBox.style.color = "var(--status-pending)";
                dom.otpTimerBox.style.animation = "none";
            }

            if (state.otpSeconds <= 0) {
                clearInterval(state.otpTimerInterval);
                playSound('warning');
                dom.otpCountdown.textContent = "หมดเวลา";
            }
        }, 1000);
    }

    function stopOtpCountdown() {
        clearInterval(state.otpTimerInterval);
        dom.otpTimerBox.style.display = "none";
    }

    // === Audio Control UI ===
    dom.audioToggleBtn.addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        if (state.soundEnabled) {
            dom.audioToggleBtn.className = "audio-toggle-btn";
            dom.audioToggleStatus.textContent = "เปิดเสียง";
            dom.audioToggleBtn.querySelector('i').className = "fa-solid fa-volume-high";
            playSound('click');
        } else {
            dom.audioToggleBtn.className = "audio-toggle-btn muted";
            dom.audioToggleStatus.textContent = "ปิดเสียงแล้ว";
            dom.audioToggleBtn.querySelector('i').className = "fa-solid fa-volume-xmark";
        }
    });

    // === Script Generative & Syncing Functions ===
    function updateScriptStep1() {
        if (!state.selectedDevice) {
            dom.scriptText1.textContent = `ลูกค้าต้องการเข้าใช้งาน Disney+ ผ่านอุปกรณ์ประเภทใดครับ? (เช่น สมาร์ททีวี / มือถือ / ไอแพด / คอมพิวเตอร์) เพื่อที่แอดมินจะได้เตรียมส่งข้อมูลเข้าอุปกรณ์ให้ถูกต้องครับ`;
        } else {
            dom.scriptText1.textContent = `ลูกค้าใช้บริการผ่านอุปกรณ์ **${state.selectedDevice}** ใช่ไหมครับ? แอดมินจะได้เตรียมส่งหน้าต่างลงทะเบียนเข้าระบบ **${state.selectedDevice}** ให้ถูกต้องครับ`;
        }
    }

    function updateScriptStep4() {
        const profile = dom.selectProfile.value;
        const pin = dom.inputPin.value.trim() || 'XXXX';
        state.selectedProfile = profile;
        state.pinCode = pin;

        dom.scriptText4.innerHTML = `🎬 <b>กฎการใช้งานบัญชี Disney+ (สำคัญมากโปรดอ่านเพื่อรักษาสิทธิ์)</b> 🎬<br><br>` +
            `📌 ช่องโปรไฟล์รับชมของคุณคือ: <b>${profile}</b><br>` +
            `🔑 รหัส PIN โปรไฟล์ของคุณคือ: <b>${pin}</b> (ห้ามเข้าไปเปลี่ยน PIN หรือใช้งานโปรไฟล์อื่นโดยเด็ดขาด)<br><br>` +
            `⚠️ <b>กฎเหล็กสำคัญที่สุด (ฝ่าฝืนโดนล็อกบัญชีทันที)</b> ⚠️<br>` +
            `1. รับชมเฉพาะโปรไฟล์ที่ตัวเองได้รับแจ้งเท่านั้น ห้ามเข้าโปรไฟล์อื่น<br>` +
            `2. ห้ามเปลี่ยนชื่อโปรไฟล์ ห้ามเปลี่ยนรูปโปรไฟล์ หรือแก้ไขสิทธิ์ใดๆ<br>` +
            `3. ห้ามล็อกอินซ้อนจอ หรือแชร์ข้อมูลบัญชีให้ผู้อื่นใช้งานร่วมกัน<br>` +
            `4. ห้ามเปลี่ยนแปลงหรือสลับภาษาของระบบเมนูหลักเด็ดขาด<br><br>` +
            `❌ <b>หากตรวจพบการล็อกอินซ้อน หรือการฝ่าฝืนกฎดังกล่าว ร้านจำเป็นต้องดึงคืนบัญชีทันทีโดยไม่มีการคืนเงินทุกกรณีครับ</b> ❌`;
    }

    // Listeners for Step 4 Dynamic fields
    dom.selectProfile.addEventListener('change', updateScriptStep4);
    dom.inputPin.addEventListener('input', () => {
        // จำกัดเฉพาะตัวเลข 4 หลัก
        dom.inputPin.value = dom.inputPin.value.replace(/[^0-9]/g, '');
        updateScriptStep4();
    });

    // Random PIN generator button
    dom.btnRandomPin.addEventListener('click', (e) => {
        e.preventDefault();
        playSound('click');
        const random = Math.floor(1000 + Math.random() * 9000).toString();
        dom.inputPin.value = random;
        updateScriptStep4();
        
        // Show miniature success float bubble
        showFloatToast(dom.btnRandomPin, "สุ่มสำเร็จ! 🎲");
    });

    // === Step 1: Device Click selection ===
    dom.deviceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            playSound('click');
            dom.deviceBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            state.selectedDevice = btn.dataset.device;
            updateScriptStep1();
        });
    });

    // === Step 2: Auto-Format Phone & Validation ===
    dom.inputPhone.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, ''); // เอาที่ไม่ใช่ตัวเลขออก
        if (val.length > 10) val = val.slice(0, 10);
        
        // ปรับฟอร์แมต 0XX-XXX-XXXX
        let formatted = '';
        if (val.length > 0) {
            formatted += val.substring(0, 3);
        }
        if (val.length > 3) {
            formatted += '-' + val.substring(3, 6);
        }
        if (val.length > 6) {
            formatted += '-' + val.substring(6, 10);
        }
        
        e.target.value = formatted;
        state.phoneNumber = formatted;

        // เปิดใช้งานปุ่ม Copy เบอร์ เมื่อกรอกเบอร์ครบ 10 หลัก (รวมขีดเป็น 12 ตัวอักษร)
        if (val.length === 10) {
            dom.btnCopyPhone2.disabled = false;
            // ปรับปรุงสคริปต์ขอเบอร์โทรศัพท์ (มีเบอร์ให้เช็กความถูกต้อง)
            dom.scriptText2.textContent = `แอดมินขอเข้าสู่ระบบโดยใช้เบอร์โทรศัพท์มือถือ ${formatted} นี้นะครับ หากเบอร์โทรถูกต้อง รบกวนกดเตรียมตัวรับรหัส OTP ต่อไปได้เลยครับ`;
            
            // เปิดให้ไปต่อได้ (ถ้ากรอกเบอร์ครบแล้ว)
            dom.btnNext2.disabled = false;
            unlockStep(3);
        } else {
            dom.btnCopyPhone2.disabled = true;
            dom.btnNext2.disabled = true;
            dom.scriptText2.textContent = `รบกวนแจ้งเบอร์โทรศัพท์ที่ใช้สมัครหรือต้องการเข้าสู่ระบบ Disney+ หน่อยครับ`;
            lockStep(3);
            lockStep(4);
        }
    });

    // === Step 3: OTP inputs handling ===
    dom.inputOtp.addEventListener('input', (e) => {
        let val = e.target.value.replace(/[^0-9]/g, '');
        if (val.length > 6) val = val.slice(0, 6);
        e.target.value = val;
        state.otpNumber = val;

        if (val.length === 6) {
            dom.btnCopyOtpVal.disabled = false;
            dom.btnNext3.disabled = false;
            unlockStep(4);
            playSound('unlocked');
        } else {
            dom.btnCopyOtpVal.disabled = true;
            dom.btnNext3.disabled = true;
            lockStep(4);
        }
    });

    // === Unified Copy to Clipboard Engine with floating bubble ===
    function showFloatToast(targetElement, text = "คัดลอกสำเร็จ! ✅") {
        const rect = targetElement.getBoundingClientRect();
        const toast = document.createElement('div');
        toast.className = 'toast-floating';
        toast.textContent = text;
        
        // กำหนดตำแหน่งให้อยู่ตรงกลางเหนือปุ่มที่คลิก
        toast.style.left = `${rect.left + window.scrollX + (rect.width / 2) - 50}px`;
        toast.style.top = `${rect.top + window.scrollY - 30}px`;
        
        document.body.appendChild(toast);
        
        // ลบทิ้งเมื่ออนิเมชันเสร็จสิ้น
        setTimeout(() => {
            toast.remove();
        }, 800);
    }

    function copyTextToClipboard(text, buttonEl, successText = "คัดลอกสำเร็จ! ✅") {
        navigator.clipboard.writeText(text).then(() => {
            playSound('copy');
            showFloatToast(buttonEl, successText);
            
            // อนิมชันปุ่มตอบรับสำเร็จ
            const originalHTML = buttonEl.innerHTML;
            buttonEl.classList.add('copied-success');
            buttonEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>คัดลอกสำเร็จ!</span>`;
            
            setTimeout(() => {
                buttonEl.classList.remove('copied-success');
                buttonEl.innerHTML = originalHTML;
            }, 1500);
        }).catch(err => {
            console.error('Could not copy text: ', err);
            alert('ไม่สามารถคัดลอกได้โดยระบบอัตโนมัติ กรุณาลองคัดลอกด้วยตนเอง');
        });
    }

    // Bind Copy Buttons
    dom.btnCopy1.addEventListener('click', () => {
        const text = dom.scriptText1.textContent.replace(/\*\*/g, '');
        copyTextToClipboard(text, dom.btnCopy1);
        // เปิดสเตป 2 ทันทีหลังจากที่ทำการก็อปคำถามอุปกรณ์สำเร็จ
        unlockStep(2);
    });

    dom.btnCopyScript2.addEventListener('click', () => {
        copyTextToClipboard(dom.scriptText2.textContent, dom.btnCopyScript2);
    });

    dom.btnCopyPhone2.addEventListener('click', () => {
        // เอาขีดออก เอาเฉพาะเบอร์โทร 10 หลักไปใช้กรอกระบบ
        const plainPhone = state.phoneNumber.replace(/-/g, '');
        copyTextToClipboard(plainPhone, dom.btnCopyPhone2, "คัดลอกเบอร์โทรแล้ว! 📱");
    });

    dom.btnCopyWaitOtp.addEventListener('click', () => {
        copyTextToClipboard(dom.scriptText3.textContent, dom.btnCopyWaitOtp);
        startOtpCountdown(); // เริ่มนับเวลาถอยหลังรอ OTP ของสเตปนี้
    });

    dom.btnCopyOtpVal.addEventListener('click', () => {
        // คัดลอกรหัส OTP นำไปล็อกอิน
        copyTextToClipboard(state.otpNumber, dom.btnCopyOtpVal, "คัดลอกรหัส OTP แล้ว! 🔑");
    });

    // 🚨 STEP 4 CRITICAL RED COPY BUTTON
    dom.btnCopyRules.addEventListener('click', () => {
        // ดึงข้อความดิบมาจาก HTML โดยแทนที่ตัวหนา/ขึ้นบรรทัดใหม่
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = dom.scriptText4.innerHTML;
        const text = tempDiv.innerText;

        copyTextToClipboard(text, dom.btnCopyRules, "ก็อปปีกฎและ PIN แล้ว! 🔥");
        
        // ปลดล็อกเงื่อนไขการจบงาน!
        state.rulesCopied = true;
        dom.btnCompleteTask.disabled = false;
        dom.btnCompleteTask.classList.add('unlocked');
        
        playSound('unlocked');
    });

    // === Navigation step switching ===
    function unlockStep(stepNum) {
        const navItem = document.getElementById(`step-nav-${stepNum}`);
        navItem.classList.remove('locked');
        navItem.disabled = false;
    }

    function lockStep(stepNum) {
        const navItem = document.getElementById(`step-nav-${stepNum}`);
        navItem.classList.add('locked');
        navItem.classList.remove('completed');
        navItem.disabled = true;
    }

    function switchStep(stepNum) {
        // เช็กสิทธิ์ว่าล็อกอยู่หรือไม่
        const targetNav = document.getElementById(`step-nav-${stepNum}`);
        if (targetNav.classList.contains('locked')) {
            playSound('warning');
            
            // สั่นหน้าจอเตือนว่าข้ามสเตปไม่ได้
            const currentPane = dom.panes[state.currentStep - 1];
            currentPane.classList.add('shake-animation');
            setTimeout(() => {
                currentPane.classList.remove('shake-animation');
            }, 300);
            return;
        }

        playSound('click');

        // จัดการ CSS Classes ของ Nav
        dom.stepNavs.forEach((nav, idx) => {
            const navStep = idx + 1;
            nav.classList.remove('active');
            if (navStep < stepNum) {
                nav.classList.add('completed');
            } else if (navStep === stepNum) {
                nav.classList.remove('completed');
                nav.classList.add('active');
            } else {
                nav.classList.remove('completed');
            }
        });

        // จัดการ Line Fill เปอร์เซ็นต์ความก้าวหน้า
        const progressPercent = ((stepNum - 1) / 3) * 100;
        dom.progressLineFill.style.width = `${progressPercent}%`;

        // สลับ Pane การแสดงผล
        dom.panes.forEach((pane, idx) => {
            if (idx + 1 === stepNum) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });

        state.currentStep = stepNum;
    }

    // Click on Nav Circles (หากปลดล็อกแล้ว)
    dom.stepNavs.forEach((nav, idx) => {
        nav.addEventListener('click', () => {
            switchStep(idx + 1);
        });
    });

    // Click Next/Back buttons in panes
    dom.btnNexts.forEach(btn => {
        btn.addEventListener('click', () => {
            const current = parseInt(btn.dataset.currentStep);
            const next = current + 1;
            
            // บันทึกความก้าวหน้าของ Step ก่อนหน้าว่าเสร็จแล้ว
            document.getElementById(`step-nav-${current}`).classList.add('completed');
            
            unlockStep(next);
            switchStep(next);
        });
    });

    dom.btnBacks.forEach(btn => {
        btn.addEventListener('click', () => {
            const current = parseInt(btn.dataset.currentStep);
            const back = current - 1;
            switchStep(back);
        });
    });

    // === Canvas Elegant Confetti Particle Engine ===
    // เอฟเฟกต์พลุกระดาษสีสันพรีเมียมเมื่อกดปิดงานเฉลิมฉลองความไวของแอดมิน
    function triggerConfetti() {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100vw';
        canvas.style.height = '100vh';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '9999';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const colors = ['#f1c40f', '#00d2ff', '#0063e5', '#ff4d4d', '#1dd1a1', '#e056fd'];
        const particles = [];

        // สร้างกระดาษสีสุ่ม 120 ชิ้นพุ่งขึ้นมาจากกึ่งกลางล่าง
        for (let i = 0; i < 150; i++) {
            particles.push({
                x: width / 2,
                y: height + 20,
                vx: (Math.random() - 0.5) * 15,
                vy: -Math.random() * 20 - 10,
                size: Math.random() * 8 + 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                opacity: 1
            });
        }

        function update() {
            ctx.clearRect(0, 0, width, height);

            let alive = false;
            particles.forEach(p => {
                if (p.opacity <= 0) return;
                alive = true;

                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.45; // แรงโน้มถ่วง
                p.vx *= 0.98; // แรงต้านอากาศ
                p.rotation += p.rotationSpeed;
                p.opacity -= 0.008;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.opacity;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            });

            if (alive) {
                requestAnimationFrame(update);
            } else {
                canvas.remove();
            }
        }

        update();
    }

    // === Step 4 Complete Workflow Handler ===
    dom.btnCompleteTask.addEventListener('click', () => {
        if (!state.rulesCopied) {
            playSound('warning');
            return;
        }

        stopSessionTimer();
        stopOtpCountdown();
        playSound('complete');
        triggerConfetti();

        // 1. เพิ่มข้อมูลเคสนี้ลงในประวัติ
        const timeSpent = dom.sessionTimer.textContent;
        const speedRating = dom.speedStatusText.textContent;
        const newRecord = {
            id: Date.now(),
            phone: state.phoneNumber || 'ไม่มีเบอร์โทร',
            device: state.selectedDevice,
            time: timeSpent,
            speed: speedRating
        };
        
        state.history.unshift(newRecord); // แทรกลงบนสุด
        updateHistoryUI();

        // 2. เด้งป๊อปอัปรายงานผลความสำเร็จสไตล์พรีเมียม
        setTimeout(() => {
            alert(`🏆 ปิดงานสำเร็จ 100%! \n\n📱 เบอร์โทรศัพท์: ${newRecord.phone}\n📺 อุปกรณ์: ${newRecord.device}\n⏱️ เวลาที่ใช้ทำรายการ: ${newRecord.time} (${newRecord.speed})\n\nระบบได้รับการล้างข้อมูลเรียบร้อยแล้ว แอดมินสามารถรับงานเคสถัดไปได้ทันทีครับ!`);
            
            // 3. รีเซ็ตหน้ากระบวนการกลับไปเริ่มสเตปที่ 1 ทั้งหมดเพื่อรับลูกค้าคนใหม่
            resetWorkflowToStart();
        }, 500);
    });

    function updateHistoryUI() {
        dom.historyCounter.textContent = `${state.history.length} เคส`;
        dom.historyListBox.innerHTML = '';

        state.history.forEach(item => {
            const speedColor = item.speed.includes('เร็ว') ? 'var(--status-success)' :
                               item.speed.includes('กลาง') ? 'var(--status-pending)' : 'var(--status-danger)';
            
            const li = document.createElement('div');
            li.className = 'history-item';
            li.innerHTML = `
                <div class="history-item-left">
                    <span class="history-item-phone"><i class="fa-solid fa-mobile-retro"></i> ${item.phone}</span>
                    <span class="history-item-device">รับชมบน: ${item.device}</span>
                </div>
                <div class="history-item-right">
                    <span class="history-item-time" style="color: ${speedColor}">${item.time}</span>
                    <span class="history-item-status">${item.speed}</span>
                </div>
            `;
            dom.historyListBox.appendChild(li);
        });
    }

    function resetWorkflowToStart() {
        // ล้างสถานะตรรกะ
        state.currentStep = 1;
        state.phoneNumber = '';
        state.otpNumber = '';
        state.rulesCopied = false;
        
        // ล้างช่องอินพุต
        dom.inputPhone.value = '';
        dom.inputOtp.value = '';
        dom.inputPin.value = '1234'; // reset to default PIN
        
        // รีเซ็ตปุ่มในอินเตอร์เฟซ
        dom.btnCopyPhone2.disabled = true;
        dom.btnNext2.disabled = true;
        dom.btnCopyOtpVal.disabled = true;
        dom.btnNext3.disabled = true;
        
        dom.btnCompleteTask.disabled = true;
        dom.btnCompleteTask.className = "btn-complete-workflow";
        
        // จัดการสถานะสเตปการทำงาน ล็อก 2-4 ใหม่
        lockStep(2);
        lockStep(3);
        lockStep(4);
        
        // สวิตช์การแสดงผลไปหน้าแรกสุด
        switchStep(1);
        
        // เริ่มต้นตัวจับเวลาเซสชันใหม่
        startSessionTimer();
        stopOtpCountdown();
        
        // ล้างปุ่มที่เลือกไว้ในขั้นตอนที่ 1 เพื่อกลับมาเป็นคำถามปลายเปิด
        dom.deviceBtns.forEach(btn => btn.classList.remove('selected'));
        state.selectedDevice = '';
        
        updateScriptStep1();
        updateScriptStep4();
    }

    // === Application Initialization ===
    function init() {
        startSessionTimer();
        updateScriptStep1();
        updateScriptStep4();
    }

    init();
});
