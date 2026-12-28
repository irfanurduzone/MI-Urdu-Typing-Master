import { auth, db } from './firebase-init.js';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { ref, push, set, onValue, update, remove } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const loginScreen = document.getElementById('loginScreen');
const adminPanel = document.getElementById('adminPanel');
const loginError = document.getElementById('loginError');

// لاگ ان فنکشن
window.loginAdmin = async function() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        if (loginError) loginError.style.display = 'none';
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.error("Login Error:", error);
        if (loginError) loginError.style.display = 'block';
    }
};

// لاگ آؤٹ فنکشن
window.logoutAdmin = async function() {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Logout Error:", error);
    }
};

// سیکیورٹی چیک (لاگ ان رہنے پر پینل کھلا رہے گا)
onAuthStateChanged(auth, (user) => {
    if (user) {
        if (loginScreen) loginScreen.style.display = 'none';
        if (adminPanel) adminPanel.style.display = 'flex';
        console.log("Logged in as:", user.email);
    } else {
        if (loginScreen) loginScreen.style.display = 'block';
        if (adminPanel) adminPanel.style.display = 'none';
    }
});

// ==========================================
// کوئز کا سوال Firebase میں محفوظ کرنے کا فنکشن
// ==========================================
window.saveQuizQuestion = async function() {
    const qText = document.getElementById('qText').value;
    const opt1 = document.getElementById('opt1').value;
    const opt2 = document.getElementById('opt2').value;
    const opt3 = document.getElementById('opt3').value;
    const opt4 = document.getElementById('opt4').value;
    const correct = document.getElementById('correctAns').value;

    if (!qText || !opt1 || !opt2 || !opt3 || !opt4 || !correct) {
        alert("براہ کرم تمام خانے بھریں اور صحیح جواب منتخب کریں!");
        return;
    }

    try {
        if (window.editingQuizId) {
            // ایڈٹ موڈ
            const dbRef = ref(db, 'quiz_questions/' + window.editingQuizId);
            await update(dbRef, {
                question: qText,
                options: [opt1, opt2, opt3, opt4],
                correctOption: parseInt(correct),
                updatedAt: Date.now()
            });
            alert("✅ سوال کامیابی سے اپ ڈیٹ ہو گیا!");
        } else {
            // نیا سوال
            const dbRef = ref(db, 'quiz_questions');
            const newRef = push(dbRef);
            await set(newRef, {
                question: qText,
                options: [opt1, opt2, opt3, opt4],
                correctOption: parseInt(correct),
                createdAt: Date.now()
            });
            alert("✅ نیا سوال کامیابی سے محفوظ ہو گیا!");
        }
        
        if (typeof window.cancelQuizEdit === 'function') window.cancelQuizEdit();
        
    } catch (error) {
        console.error("Save Error:", error);
        alert("❌ محفوظ کرنے میں خرابی آئی: " + error.message);
    }
};
// Firebase سے سوالات لسٹ میں دکھانے کا فنکشن
window.loadQuizQuestionsList = function() {
    const dbRef = ref(db, 'quiz_questions');
    const listContainer = document.getElementById('quizListContainer');
    
    if(!listContainer) return;
    listContainer.innerHTML = '<p style="text-align: center; opacity: 0.7;">ڈیٹا لوڈ ہو رہا ہے...</p>';

    onValue(dbRef, (snapshot) => {
        window.allQuizData = [];
        
        if (snapshot.exists()) {
            snapshot.forEach((childSnapshot) => {
                window.allQuizData.push({
                    id: childSnapshot.key,
                    ...childSnapshot.val()
                });
            });
        }
        
        // سرچ انپٹ کے مطابق فلٹر کر کے رینڈر کریں
        const searchQuery = document.getElementById('quizSearchInput')?.value?.trim().toLowerCase() || '';
        const filtered = searchQuery 
            ? window.allQuizData.filter(q => 
                (q.question || '').toLowerCase().includes(searchQuery) ||
                (q.options && q.options.some(o => (o || '').toLowerCase().includes(searchQuery)))
              )
            : window.allQuizData;
        
        if (typeof window.renderQuizList === 'function') {
            window.renderQuizList(filtered);
        }
    });
};
// ==========================================
// ٹرانسلیٹر کے فنکشنز
// ==========================================
// کوئز سوال ڈیلیٹ کرنے کا فنکشن
window.deleteQuizQuestion = async function(id) {
    if (!confirm('کیا آپ واقعی یہ سوال ڈیلیٹ کرنا چاہتے ہیں؟')) return;
    
    try {
        const dbRef = ref(db, 'quiz_questions/' + id);
        await remove(dbRef);
        alert("🗑️ سوال کامیابی سے ڈیلیٹ ہو گیا!");
    } catch (error) {
        console.error("Delete Error:", error);
        alert("❌ ڈیلیٹ کرنے میں خرابی آئی: " + error.message);
    }
};
// ٹرانسلیٹر لفظ ڈیلیٹ کرنے کا فنکشن
window.deleteTranslatorWord = async function(id) {
    if (!confirm('کیا آپ واقعی یہ لفظ ڈیلیٹ کرنا چاہتے ہیں؟')) return;
    
    try {
        const dbRef = ref(db, 'translator_words/' + id);
        await remove(dbRef);
        alert("🗑️ لفظ کامیابی سے ڈیلیٹ ہو گیا!");
    } catch (error) {
        console.error("Delete Error:", error);
        alert("❌ ڈیلیٹ کرنے میں خرابی آئی: " + error.message);
    }
};
// ٹرانسلیٹر کا لفظ محفوظ کرنے کا فنکشن
window.saveTranslatorWord = async function() {
    const word = document.getElementById('word').value;
    const trans = document.getElementById('translation').value;
    const gender = document.getElementById('gender').value;
    const alts = document.getElementById('alternatives').value;

    if (!word || !trans) {
        alert("لفظ اور ترجمہ لکھنا لازمی ہے!");
        return;
    }

    const alternativesArray = alts.split(',').map(s => s.trim()).filter(Boolean);

    try {
        if (window.editingTranslatorId) {
            // ایڈٹ موڈ
            const dbRef = ref(db, 'translator_words/' + window.editingTranslatorId);
            await update(dbRef, {
                word: word,
                translation: trans,
                gender: gender,
                alternatives: alternativesArray,
                updatedAt: Date.now()
            });
            alert("✅ لفظ کامیابی سے اپ ڈیٹ ہو گیا!");
        } else {
            // نیا لفظ
            const dbRef = ref(db, 'translator_words');
            const newRef = push(dbRef);
            await set(newRef, {
                word: word,
                translation: trans,
                gender: gender,
                alternatives: alternativesArray,
                createdAt: Date.now()
            });
            alert("✅ لفظ کامیابی سے محفوظ ہو گیا!");
        }
        
        if (typeof window.cancelTranslatorEdit === 'function') window.cancelTranslatorEdit();
        
    } catch (error) {
        console.error("Save Error:", error);
        alert("❌ محفوظ کرنے میں خرابی آئی: " + error.message);
    }
};

// ٹرانسلیٹر کی لسٹ لوڈ کرنے کا فنکشن
window.loadTranslatorList = function() {
    const dbRef = ref(db, 'translator_words');
    const listContainer = document.getElementById('translatorListContainer');
    
    if(!listContainer) return;
    listContainer.innerHTML = '<p style="text-align: center; opacity: 0.7;">ڈیٹا لوڈ ہو رہا ہے...</p>';

    onValue(dbRef, (snapshot) => {
        window.allTranslatorData = [];
        
        if (snapshot.exists()) {
            snapshot.forEach((childSnapshot) => {
                window.allTranslatorData.push({
                    id: childSnapshot.key,
                    ...childSnapshot.val()
                });
            });
        }
        
        // سرچ انپٹ کے مطابق فلٹر کر کے رینڈر کریں
        const searchQuery = document.getElementById('translatorSearchInput')?.value?.trim().toLowerCase() || '';
        const filtered = searchQuery 
            ? window.allTranslatorData.filter(w => 
                (w.word || '').toLowerCase().includes(searchQuery) ||
                (w.translation || '').toLowerCase().includes(searchQuery) ||
                (Array.isArray(w.alternatives) ? w.alternatives.join(' ') : (w.alternatives || '')).toLowerCase().includes(searchQuery)
              )
            : window.allTranslatorData;
        
        if (typeof window.renderTranslatorList === 'function') {
            window.renderTranslatorList(filtered);
        }
    });
};

// کوئز کے بلک سوالات محفوظ کرنے کا فنکشن
window.saveBulkQuizQuestions = async function() {
    const text = document.getElementById('quizBulkText').value;
    if (!text.trim()) {
        alert("پہلے کچھ سوالات پیسٹ کریں!");
        return;
    }

    // ہر سوال کو خالی لائن سے الگ کریں
    const blocks = text.trim().split(/\n\s*\n/);
    let savedCount = 0;

    try {
        for (const block of blocks) {
            const lines = block.split("\n");
            let q = { question: "", options: ["", "", "", ""], correctOption: 0 };

            lines.forEach(line => {
                const [key, ...rest] = line.split(":");
                const val = rest.join(":").trim();
                const k = key.trim();

                if (k.includes("سوال")) q.question = val;
                else if (k.includes("آپشن 1") || k.includes("option 1")) q.options[0] = val;
                else if (k.includes("آپشن 2") || k.includes("option 2")) q.options[1] = val;
                else if (k.includes("آپشن 3") || k.includes("option 3")) q.options[2] = val;
                else if (k.includes("آپشن 4") || k.includes("option 4")) q.options[3] = val;
                else if (k.includes("صحیح جواب") || k.includes("correct")) q.correctOption = parseInt(val);
            });

            if (q.question && q.options.every(o => o) && q.correctOption >= 1 && q.correctOption <= 4) {
                const dbRef = ref(db, 'quiz_questions');
                const newRef = push(dbRef);
                await set(newRef, {
                    question: q.question,
                    options: q.options,
                    correctOption: q.correctOption,
                    createdAt: Date.now()
                });
                savedCount++;
            }
        }

        if (savedCount > 0) {
            alert(`✅ ${savedCount} سوالات کامیابی سے محفوظ ہو گئے!`);
            document.getElementById('quizBulkText').value = '';
        } else {
            alert("❌ کوئی صحیح فارمیٹ کا سوال نہیں ملا۔ براہ کرم فارمیٹ چیک کریں۔");
        }
    } catch (error) {
        console.error("Bulk Save Error:", error);
        alert("❌ محفوظ کرنے میں خرابی آئی: " + error.message);
    }
};
// ٹرانسلیٹر کے بلک الفاظ محفوظ کرنے کا فنکشن
window.saveBulkTranslatorWords = async function() {
    const text = document.getElementById('translatorBulkText').value;
    if (!text.trim()) {
        alert("پہلے کچھ الفاظ پیسٹ کریں!");
        return;
    }

    const blocks = text.trim().split(/\n\s*\n/);
    let savedCount = 0;

    try {
        for (const block of blocks) {
            const lines = block.split("\n");
            let w = { word: "", translation: "", gender: "neutral", alternatives: [] };

            lines.forEach(line => {
                const [key, ...rest] = line.split(":");
                const val = rest.join(":").trim();
                const k = key.trim();

                if (k.includes("لفظ") || k.includes("word")) w.word = val;
                else if (k.includes("ترجمہ") || k.includes("translation")) w.translation = val;
                else if (k.includes("جنس") || k.includes("gender")) {
                    if (val.includes("مرد") || val.toLowerCase().includes("male")) w.gender = "male";
                    else if (val.includes("عورت") || val.toLowerCase().includes("female")) w.gender = "female";
                    else w.gender = "neutral";
                }
                else if (k.includes("متبادل") || k.includes("alternative")) {
                    w.alternatives = val.split(',').map(s => s.trim()).filter(Boolean);
                }
            });

            if (w.word && w.translation) {
                const dbRef = ref(db, 'translator_words');
                const newRef = push(dbRef);
                await set(newRef, {
                    ...w,
                    createdAt: Date.now()
                });
                savedCount++;
            }
        }

        if (savedCount > 0) {
            alert(`✅ ${savedCount} الفاظ کامیابی سے محفوظ ہو گئے!`);
            document.getElementById('translatorBulkText').value = '';
        } else {
            alert("❌ کوئی صحیح فارمیٹ کا لفظ نہیں ملا۔");
        }
    } catch (error) {
        console.error("Bulk Save Error:", error);
        alert("❌ محفوظ کرنے میں خرابی آئی: " + error.message);
    }
};
