// ===== عناصر =====
const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const browseBtn = document.getElementById('browseBtn');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const removeFile = document.getElementById('removeFile');
const category = document.getElementById('category');
const format = document.getElementById('format');
const convertBtn = document.getElementById('convertBtn');
const progressWrap = document.getElementById('progressWrap');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const progressLabel = document.getElementById('progressLabel');
const result = document.getElementById('result');
const resultText = document.getElementById('resultText');
const downloadBtn = document.getElementById('downloadBtn');
const statusMsg = document.getElementById('statusMsg');

let selectedFile = null;
let ffmpeg = null;

// ===== زبان ٹوگل =====
document.getElementById('languageToggle').addEventListener('click', () => {
  const html = document.documentElement;
  const isRtl = html.getAttribute('dir') === 'rtl';
  html.setAttribute('dir', isRtl ? 'ltr' : 'rtl');
  document.body.setAttribute('dir', isRtl ? 'ltr' : 'rtl');
  document.getElementById('languageToggle').textContent = isRtl ? 'اردو' : 'English';
  document.querySelectorAll('[data-ur]').forEach(el => {
    el.innerHTML = isRtl ? el.dataset.en : el.dataset.ur;
  });
});

// ===== فارمیٹ لسٹ اپ ڈیٹ =====
function updateFormats() {
  const type = category.value;
  format.innerHTML = '';
  if (type === 'audio') {
    format.innerHTML = `
      <option value="mp3">MP3</option>
      <option value="wav">WAV</option>
      <option value="m4a">M4A</option>
      <option value="ogg">OGG</option>
    `;
  } else {
    format.innerHTML = `
      <option value="mp4">MP4</option>
      <option value="avi">AVI</option>
      <option value="mkv">MKV</option>
      <option value="mov">MOV</option>
    `;
  }
}
category.addEventListener('change', updateFormats);
updateFormats();

// ===== فائل منتخب کرنا =====
browseBtn.addEventListener('click', () => fileInput.click());
dropzone.addEventListener('click', (e) => {
  if (e.target === dropzone || e.target.closest('.upload-icon')) fileInput.click();
});
dropzone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') fileInput.click();
});

fileInput.addEventListener('change', (e) => {
  if (e.target.files.length) handleFile(e.target.files[0]);
});

dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('dragover');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('dragover');
  if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
});

function handleFile(file) {
  selectedFile = file;
  fileName.textContent = file.name;
  fileSize.textContent = formatSize(file.size);
  fileInfo.classList.add('visible');
  result.classList.remove('visible');
  statusMsg.classList.remove('visible');
  progressWrap.classList.remove('visible');
}

removeFile.addEventListener('click', () => {
  selectedFile = null;
  fileInput.value = '';
  fileInfo.classList.remove('visible');
  result.classList.remove('visible');
  progressWrap.classList.remove('visible');
});

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// ===== FFmpeg لوڈ کرنا =====
async function loadFFmpeg() {
  if (ffmpeg) return ffmpeg;
  const { FFmpeg } = FFmpegWASM;
  ffmpeg = new FFmpeg();
  ffmpeg.on('log', ({ message }) => console.log(message));
  ffmpeg.on('progress', ({ progress }) => {
    const pct = Math.min(100, Math.round(progress * 100));
    progressFill.style.width = pct + '%';
    progressText.textContent = pct + '%';
  });
  await ffmpeg.load({
    coreURL: 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.js',
    wasmURL: 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.wasm',
  });
  return ffmpeg;
}

// ===== کنورژن =====
convertBtn.addEventListener('click', async () => {
  if (!selectedFile) {
    showStatus('پہلے فائل منتخب کریں!');
    return;
  }
  statusMsg.classList.remove('visible');
  result.classList.remove('visible');
  convertBtn.disabled = true;
  progressWrap.classList.add('visible');
  progressFill.style.width = '0%';
  progressText.textContent = '0%';
  progressLabel.textContent = 'FFmpeg لوڈ ہو رہا ہے...';

  try {
    const ff = await loadFFmpeg();

    const inputExt = selectedFile.name.split('.').pop() || 'input';
    const inputName = 'input.' + inputExt;
    const outputName = 'output.' + format.value;

    await ff.writeFile(inputName, new Uint8Array(await selectedFile.arrayBuffer()));

    progressLabel.textContent = 'کنورٹ ہو رہا ہے...';
    const args = ['-i', inputName];
    if (category.value === 'audio') {
      args.push('-vn', '-b:a', '192k');
    }
    args.push(outputName);

    await ff.exec(args);

    const data = await ff.readFile(outputName);
    const blob = new Blob([data.buffer], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);

    downloadBtn.href = url;
    downloadBtn.download = selectedFile.name.replace(/\.[^.]+$/, '') + '.' + format.value;
    resultText.textContent = '✅ تیار! ڈاؤن لوڈ کریں:';
    result.classList.add('visible');
    progressLabel.textContent = 'مکمل!';
  } catch (err) {
    console.error(err);
    showStatus('کنورژن ناکام: ' + err.message);
    progressWrap.classList.remove('visible');
  } finally {
    convertBtn.disabled = false;
  }
});

function showStatus(msg) {
  statusMsg.textContent = '⚠️ ' + msg;
  statusMsg.classList.add('visible');
}