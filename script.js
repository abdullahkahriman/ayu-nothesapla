const vizeIn    = document.getElementById('vize');
const finalIn   = document.getElementById('final');
const resultHint = document.getElementById('resultHint');
const resetButton = document.getElementById('resetBtn');
const methodDialog = document.getElementById('infoModal');
const formatScore = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});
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

function readGrade(input) {
    const invalid = !input.validity.valid;
    input.setAttribute('aria-invalid', String(invalid));
    document.getElementById(input.id + 'Error').hidden = !invalid;
    return invalid ? NaN : input.valueAsNumber;
}

function calculate() {
    const vize = readGrade(vizeIn);
    const final = readGrade(finalIn);
    const hasVize = Number.isFinite(vize);
    const hasResult = hasVize && Number.isFinite(final);

    resetButton.disabled = [vizeIn, finalIn].every(input => !input.value && input.validity.valid);
    resultHint.hidden = hasVize;
    statusBox.hidden = !hasResult;
    resultState = 'idle';

    const vizeContribution = vize * 0.3;
    reqCB.textContent = hasVize ? formatScore.format((70 - vizeContribution) / 0.7) : '—';
    reqCC.textContent = hasVize ? formatScore.format((60 - vizeContribution) / 0.7) : '—';

    if (!hasResult) return;

    const total = Number((vizeContribution + final * 0.7).toFixed(2));
    totalScore.textContent = formatScore.format(total);
    statusBox.style.setProperty('--score', total + '%');

    if (total >= 70) {
        resultState = 'happy';
        statusBox.dataset.tone = 'pass';
        statusText.textContent = 'Geçti (CB)';
    } else if (total >= 60) {
        resultState = 'happy';
        statusBox.dataset.tone = 'conditional';
        statusText.textContent = 'Şartlı geçti (CC+)';
    } else {
        resultState = 'sad';
        statusBox.dataset.tone = 'fail';
        statusText.textContent = 'Kaldı';
    }
}

[vizeIn, finalIn].forEach(input => {
    input.addEventListener('focus', () => setBearState('typing'));
    input.addEventListener('input', () => {
        calculate();
        setBearState(resultState !== 'idle' ? resultState : 'typing');
    });
    input.addEventListener('blur', () => setBearState(resultState));
});

resetButton.addEventListener('click', () => {
    vizeIn.value = '';
    finalIn.value = '';
    vizeIn.focus();
    calculate();
});

document.getElementById('infoBtn').addEventListener('click', () => methodDialog.showModal());

methodDialog.addEventListener('click', event => {
    if (event.target !== methodDialog) return;
    const bounds = methodDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
        methodDialog.close();
    }
});

calculate();
setBearState(resultState);
