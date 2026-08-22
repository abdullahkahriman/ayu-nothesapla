const vizeIn    = document.getElementById('vize');
const finalIn   = document.getElementById('final');
const results   = document.getElementById('results');
const reqCB     = document.getElementById('reqCB');
const reqCC     = document.getElementById('reqCC');
const statusBox = document.getElementById('statusBox');
const totalScore = document.getElementById('totalScore');
const statusText = document.getElementById('statusText');

const rightArm     = document.getElementById('rightArm');
const leftArm      = document.getElementById('leftArm');
const rightEyeOpen = document.getElementById('rightEyeOpen');
const rightEyeShine = document.getElementById('rightEyeShine');
const mouthNormal  = document.getElementById('mouthNormal');
const mouthHappy   = document.getElementById('mouthHappy');
const mouthSad     = document.getElementById('mouthSad');
const cheekLeft    = document.getElementById('cheekLeft');
const cheekRight   = document.getElementById('cheekRight');
const browsNormal  = document.getElementById('browsNormal');
const browsSad     = document.getElementById('browsSad');
const browsHappy   = document.getElementById('browsHappy');
const tears        = document.getElementById('tears');

let resultState    = 'idle';
let currentBearState = 'idle';

function setBearState(state) {
    if (state === currentBearState) return;
    currentBearState = state;

    rightArm.style.transform = 'translate(0,0) rotate(0deg)';
    leftArm.style.transform  = 'translate(0,0) rotate(0deg)';
    rightEyeOpen.style.opacity  = '1';
    rightEyeShine.style.opacity = '1';
    mouthNormal.style.opacity = '1';
    mouthHappy.style.opacity  = '0';
    mouthSad.style.opacity    = '0';
    cheekLeft.style.opacity   = '0';
    cheekRight.style.opacity  = '0';
    browsNormal.style.opacity = '1';
    browsSad.style.opacity    = '0';
    browsHappy.style.opacity  = '0';
    tears.style.opacity       = '0';

    if (state === 'typing') {
        rightArm.style.transform    = 'translate(-48px, -80px)';
        rightEyeOpen.style.opacity  = '0';
        rightEyeShine.style.opacity = '0';
    } else if (state === 'happy') {
        leftArm.style.transform  = 'translate(-16px, -88px) rotate(-30deg)';
        rightArm.style.transform = 'translate(16px, -88px) rotate(30deg)';
        mouthNormal.style.opacity = '0';
        mouthHappy.style.opacity  = '1';
        cheekLeft.style.opacity   = '0.7';
        cheekRight.style.opacity  = '0.7';
        browsNormal.style.opacity = '0';
        browsHappy.style.opacity  = '1';
    } else if (state === 'sad') {
        mouthNormal.style.opacity = '0';
        mouthSad.style.opacity    = '1';
        browsNormal.style.opacity = '0';
        browsSad.style.opacity    = '1';
        tears.style.opacity       = '1';
    }
}

function calculate() {
    const vize  = parseFloat(vizeIn.value);
    const final = parseFloat(finalIn.value);

    if (isNaN(vize) || vize < 0 || vize > 100) {
        results.classList.add('hidden');
        resultState = 'idle';
        return;
    }

    results.classList.remove('hidden');

    const vizeKatki = vize * 0.3;
    const neededCB  = (70 - vizeKatki) / 0.7;
    const neededCC  = (60 - vizeKatki) / 0.7;

    reqCB.innerText = neededCB > 100 ? 'X' : Math.max(0, neededCB).toFixed(2);
    reqCC.innerText = neededCC > 100 ? 'X' : Math.max(0, neededCC).toFixed(2);

    if (!isNaN(final) && final >= 0 && final <= 100) {
        statusBox.classList.remove('hidden');

        const total = (vizeKatki + final * 0.7).toFixed(2);
        totalScore.innerText = total;

        const base = 'p-6 rounded-2xl border-2 text-center shadow-lg transition-all duration-500 ';

        if (total >= 60) {
            resultState = 'happy';
            statusBox.className = base + (total >= 70
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-amber-50 border-amber-200 text-amber-700');
            statusText.innerText = total >= 70 ? 'GEÇTİ (CB)' : 'ŞARTLI GEÇTİ (CC+)';
        } else {
            resultState = 'sad';
            statusBox.className = base + 'bg-rose-50 border-rose-200 text-rose-700';
            statusText.innerText = 'KALDI';
        }
    } else {
        statusBox.classList.add('hidden');
        resultState = 'idle';
    }
}

[vizeIn, finalIn].forEach(input => {
    input.addEventListener('focus', () => {
        setBearState('typing');
    });

    input.addEventListener('input', () => {
        calculate();
        setBearState(resultState !== 'idle' ? resultState : 'typing');
    });

    input.addEventListener('blur', () => {
        setBearState(resultState);
    });
});
