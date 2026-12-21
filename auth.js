<!DOCTYPE html>
<html lang="ur" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MI Urdu Quiz - Admin Panel</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .login-container { background: rgba(255, 255, 255, 0.2); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); border: 1px solid rgba(255, 255, 255, 0.3); padding: 40px; border-radius: 20px; box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(255,255,255,0.1); width: 100%; max-width: 350px; text-align: center; color: white; }
        .login-container h2 { margin-bottom: 30px; font-weight: 600; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
        .input-group { position: relative; margin: 15px 0; }
        .input-group input { width: 100%; padding: 15px 40px 15px 15px; border: none; border-radius: 10px; background: rgba(255, 255, 255, 0.9); box-sizing: border-box; font-size: 16px; color: #333; box-shadow: inset 2px 2px 5px rgba(0,0,0,0.1); transition: 0.3s; }
        .input-group input:focus { outline: none; background: #fff; box-shadow: 0 0 10px rgba(255,255,255,0.5); }
        #email { direction: ltr; text-align: left; }
        .toggle-password { position: absolute; left: 15px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #666; }
        button { width: 100%; padding: 15px; background: linear-gradient(to right, #00c6ff, #0072ff); color: white; border: none; border-radius: 10px; cursor: pointer; font-size: 18px; font-weight: bold; margin-top: 20px; box-shadow: 0 4px 15px rgba(0, 114, 255, 0.4); transition: 0.3s; }
        button:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0, 114, 255, 0.6); }
        .error { color: #ff4b4b; font-size: 14px; margin-top: 15px; display: none; font-weight: bold; text-shadow: 1px 1px 2px rgba(0,0,0,0.2); }
        .dashboard-grid { display: grid; grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(3, 1fr); gap: 15px; flex: 1; overflow: hidden; }
        .dash-card { background: linear-gradient(135deg, rgba(0, 114, 255, 0.7), rgba(0, 198, 255, 0.7)); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.4); border-radius: 15px; box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2), inset 0 0 15px rgba(255,255,255,0.2); display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; cursor: pointer; transition: all 0.3s ease; text-align: center; padding: 10px; }
        .dash-card i { font-size: 35px; margin-bottom: 10px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
        .dash-card span { font-size: 16px; font-weight: bold; text-shadow: 1px 1px 3px rgba(0,0,0,0.3); }
        .dash-card:hover { transform: translateY(-5px) scale(1.02); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(255,255,255,0.4); background: linear-gradient(135deg, rgba(0, 114, 255, 0.9), rgba(0, 198, 255, 0.9)); }
        .logout-card { background: linear-gradient(135deg, rgba(255, 65, 108, 0.7), rgba(255, 75, 43, 0.7)); }
        .logout-card:hover { background: linear-gradient(135deg, rgba(255, 65, 108, 0.9), rgba(255, 75, 43, 0.9)); }
        
        /* نیا اسٹائل: سرچ باکس اور ایڈٹ/ڈیلیٹ بٹن */
        .search-box { width: 100%; padding: 10px 15px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9); margin-bottom: 10px; font-size: 14px; box-sizing: border-box; }
        .item-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-bottom: 1px solid rgba(255,255,255,0.1); gap: 10px; }
        .item-row:hover { background: rgba(255,255,255,0.1); border-radius: 6px; }
        .item-text { flex: 1; font-size: 13px; word-break: break-word; }
        .item-actions { display: flex; gap: 5px; flex-shrink: 0; }
        .btn-edit { background: #ffc107; color: #000; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 12px; width: auto; margin: 0; }
        .btn-edit:hover { background: #e0a800; transform: none; box-shadow: none; }
        .btn-delete { background: #dc3545; color: #fff; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 12px; width: auto; margin: 0; }
        .btn-delete:hover { background: #c82333; transform: none; box-shadow: none; }
        .edit-mode-badge { background: #ffc107; color: #000; padding: 3px 8px; border-radius: 5px; font-size: 12px; font-weight: bold; margin-bottom: 10px; display: inline-block; }
        .cancel-edit { background: #6c757d; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 12px; width: auto; margin: 5px 0; }
    </style>
</head>
<body>

    <!-- لاگ ان اسکرین -->
    <div class="login-container" id="loginScreen">
        <h2><i class="fas fa-lock"></i> ایڈمن لاگ ان</h2>
        <div class="input-group">
            <input type="email" id="email" placeholder="ای میل" required>
        </div>
        <div class="input-group">
            <input type="password" id="password" placeholder="پاسورڈ" required>
            <i class="fas fa-eye toggle-password" onclick="togglePassword()"></i>
        </div>
        <button onclick="loginAdmin()">لاگ ان کریں</button>
        <div class="error" id="loginError">غلط ای میل یا پاسورڈ!</div>
    </div>

    <!-- مین پینل -->
    <div class="login-container" id="adminPanel" style="display: none; max-width: 650px; width: 90%; padding: 25px; text-align: right; height: 90vh; flex-direction: column;">
        
        <!-- ہیڈر -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 15px; margin-bottom: 20px;">
            <h2 style="margin: 0; font-size: 22px; color: white;"><i class="fas fa-user-shield"></i> ایڈمن ڈیش بورڈ</h2>
        </div>

        <!-- 6 کارڈز کا گرڈ -->
        <div class="dashboard-grid">
            <div class="dash-card" onclick="openQuizManager()">
                <i class="fas fa-question-circle"></i><span>کوئز مینیجر</span>
            </div>
            <div class="dash-card" onclick="openTranslatorManager()">
                <i class="fas fa-language"></i><span>ٹرانسلیٹر</span>
            </div>
            <div class="dash-card" onclick="alert('فیچرز جلد آ رہے ہیں!')">
                <i class="fas fa-gamepad"></i><span>فیچرز / گیمز</span>
            </div>
            <div class="dash-card" onclick="alert('ایڈمن مینجمنٹ جلد آ رہی ہے!')">
                <i class="fas fa-users-cog"></i><span>ایڈمن مینجمنٹ</span>
            </div>
            <div class="dash-card" onclick="alert('سیٹنگز جلد آ رہی ہیں!')">
                <i class="fas fa-cogs"></i><span>سیٹنگز</span>
            </div>
            <div class="dash-card logout-card" onclick="logoutAdmin()">
                <i class="fas fa-sign-out-alt"></i><span>لاگ آؤٹ</span>
            </div>
        </div>

        <!-- کوئز مینیجر کا سیکشن -->
        <div id="quizManagerSection" style="display: none; flex-direction: column; flex: 1; overflow-y: auto;">
            <div style="margin-bottom: 15px;">
                <button onclick="showDashboard()" style="width: auto; padding: 8px 15px; font-size: 14px; background: rgba(255,255,255,0.3); margin: 0; border-radius: 8px;">
                    <i class="fas fa-arrow-right"></i> واپس ڈیش بورڈ پر جائیں
                </button>
            </div>
            <div style="background: rgba(255,255,255,0.15); padding: 20px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.2);">
                <h3 style="margin-top: 0; color: white;">نیا سوال شامل کریں (کوئز)</h3>
                <div id="quizEditBadge" class="edit-mode-badge" style="display: none;">
                    <i class="fas fa-edit"></i> ایڈٹ موڈ
                    <button class="cancel-edit" onclick="cancelQuizEdit()" style="margin-right: 10px;">منسوخ کریں</button>
                </div>
                <input type="text" id="qText" placeholder="سوال یہاں لکھیں" style="width: 100%; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9); margin-bottom: 10px;">
                <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                    <input type="text" id="opt1" placeholder="آپشن 1" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                    <input type="text" id="opt2" placeholder="آپشن 2" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                </div>
                <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                    <input type="text" id="opt3" placeholder="آپشن 3" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                    <input type="text" id="opt4" placeholder="آپشن 4" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                </div>
                <select id="correctAns" style="width: 100%; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9); margin-bottom: 15px;">
                    <option value="">صحیح جواب منتخب کریں...</option>
                    <option value="1">آپشن 1</option>
                    <option value="2">آپشن 2</option>
                    <option value="3">آپشن 3</option>
                    <option value="4">آپشن 4</option>
                </select>
                <button onclick="saveQuizQuestion()" id="quizSaveBtn" style="width: 100%; background: #28a745; color: white; padding: 12px; border-radius: 8px; border: none; font-size: 16px; cursor: pointer;">
                    <i class="fas fa-save"></i> سوال محفوظ کریں
                </button>
                
                <!-- بلک پیسٹ -->
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.2);">
                    <h4 style="margin-top: 0; color: white;">ایک ساتھ کئی سوالات شامل کریں (بلک پیسٹ)</h4>
                    <textarea id="quizBulkText" rows="5" style="width: 100%; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9); font-family: monospace;" placeholder="سوال: پاکستان کا دارالحکومت کیا ہے؟
آپشن 1: کراچی
آپشن 2: اسلام آباد
آپشن 3: لاہور
آپشن 4: پشاور
صحیح جواب: 2"></textarea>
                    <button onclick="saveBulkQuizQuestions()" style="width: 100%; background: #007bff; color: white; padding: 12px; border-radius: 8px; border: none; font-size: 16px; cursor: pointer; margin-top: 10px;">
                        <i class="fas fa-upload"></i> بلک محفوظ کریں
                    </button>
                </div>
                
                <!-- محفوظ شدہ سوالات کی لسٹ + سرچ -->
                <div style="margin-top: 20px;">
                    <h3 style="margin-top: 0; color: white;">محفوظ شدہ سوالات کی لسٹ</h3>
                    <input type="text" id="quizSearchInput" class="search-box" placeholder="🔍 سوال سرچ کریں..." oninput="searchQuizList()">
                    <div id="quizListContainer" style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; max-height: 250px; overflow-y: auto; font-size: 14px; color: white;">
                        <p style="text-align: center; opacity: 0.7;">لوڈ ہو رہا ہے...</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- ٹرانسلیٹر مینیجر کا سیکشن -->
        <div id="translatorManagerSection" style="display: none; flex-direction: column; flex: 1; overflow-y: auto;">
            <div style="margin-bottom: 15px;">
                <button onclick="showDashboard()" style="width: auto; padding: 8px 15px; font-size: 14px; background: rgba(255,255,255,0.3); margin: 0; border-radius: 8px;">
                    <i class="fas fa-arrow-right"></i> واپس ڈیش بورڈ پر جائیں
                </button>
            </div>
            <div style="background: rgba(255,255,255,0.15); padding: 20px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.2);">
                <h3 style="margin-top: 0; color: white;">نیا لفظ شامل کریں (لغت / ٹرانسلیٹر)</h3>
                <div id="translatorEditBadge" class="edit-mode-badge" style="display: none;">
                    <i class="fas fa-edit"></i> ایڈٹ موڈ
                    <button class="cancel-edit" onclick="cancelTranslatorEdit()" style="margin-right: 10px;">منسوخ کریں</button>
                </div>
                <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                    <input type="text" id="word" placeholder="لفظ" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                    <input type="text" id="translation" placeholder="ترجمہ" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                </div>
                <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                    <select id="gender" style="flex: 1; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                        <option value="male">مرد</option>
                        <option value="female">عورت</option>
                        <option value="neutral">غیر جانبدار</option>
                    </select>
                    <input type="text" id="alternatives" placeholder="متبادل الفاظ (کاما سے الگ کریں)" style="flex: 2; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9);">
                </div>
                <button onclick="saveTranslatorWord()" id="translatorSaveBtn" style="width: 100%; background: #28a745; color: white; padding: 12px; border-radius: 8px; border: none; font-size: 16px; cursor: pointer;">
                    <i class="fas fa-save"></i> لفظ محفوظ کریں
                </button>
                
                <!-- ٹرانسلیٹر بلک پیسٹ -->
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.2);">
                    <h4 style="margin-top: 0; color: white;">ایک ساتھ کئی الفاظ شامل کریں (بلک پیسٹ)</h4>
                    <textarea id="translatorBulkText" rows="5" style="width: 100%; padding: 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.9); font-family: monospace;" placeholder="لفظ: کتاب
ترجمہ: Book
جنس: female
متبادل: کتابیں, کتابوں"></textarea>
                    <button onclick="saveBulkTranslatorWords()" style="width: 100%; background: #007bff; color: white; padding: 12px; border-radius: 8px; border: none; font-size: 16px; cursor: pointer; margin-top: 10px;">
                        <i class="fas fa-upload"></i> بلک محفوظ کریں
                    </button>
                </div>
                
                <!-- محفوظ شدہ الفاظ کی لسٹ + سرچ -->
                <div style="margin-top: 20px;">
                    <h3 style="margin-top: 0; color: white;">محفوظ شدہ الفاظ کی لسٹ</h3>
                    <input type="text" id="translatorSearchInput" class="search-box" placeholder="🔍 لفظ سرچ کریں..." oninput="searchTranslatorList()">
                    <div id="translatorListContainer" style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; max-height: 250px; overflow-y: auto; font-size: 14px; color: white;">
                        <p style="text-align: center; opacity: 0.7;">لوڈ ہو رہا ہے...</p>
                    </div>
                </div>
            </div>
        </div>

    </div>

    <script>
        // ===== ایڈٹ موڈ کے لیے گلوبل ویری ایبلز =====
        window.editingQuizId = null;
        window.editingTranslatorId = null;
        window.allQuizData = [];
        window.allTranslatorData = [];

        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const icon = document.querySelector('.toggle-password');
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        }

        function openQuizManager() {
            document.querySelector('.dashboard-grid').style.display = 'none'; 
            document.getElementById('quizManagerSection').style.display = 'flex'; 
            if(typeof window.loadQuizQuestionsList === 'function') {
                window.loadQuizQuestionsList();
            }
        }

        function openTranslatorManager() {
            document.querySelector('.dashboard-grid').style.display = 'none'; 
            document.getElementById('translatorManagerSection').style.display = 'flex'; 
            if(typeof window.loadTranslatorList === 'function') {
                window.loadTranslatorList();
            }
        }

        function showDashboard() {
            document.querySelector('.dashboard-grid').style.display = 'grid'; 
            document.getElementById('quizManagerSection').style.display = 'none'; 
            document.getElementById('translatorManagerSection').style.display = 'none';
            cancelQuizEdit();
            cancelTranslatorEdit();
        }

        // ===== کوئز سرچ =====
        function searchQuizList() {
            const query = document.getElementById('quizSearchInput').value.trim().toLowerCase();
            const container = document.getElementById('quizListContainer');
            if (!window.allQuizData || window.allQuizData.length === 0) return;
            
            const filtered = query 
                ? window.allQuizData.filter(q => 
                    (q.question || '').toLowerCase().includes(query) ||
                    (q.options && q.options.some(o => o.toLowerCase().includes(query)))
                  )
                : window.allQuizData;
            
            renderQuizList(filtered);
        }

        // ===== کوئز لسٹ رینڈر =====
        window.renderQuizList = function(questions) {
            const container = document.getElementById('quizListContainer');
            if (!questions || questions.length === 0) {
                container.innerHTML = '<p style="text-align: center; opacity: 0.7;">کوئی سوال نہیں ملا</p>';
                return;
            }
            let html = '';
            questions.forEach((q, idx) => {
                const id = q.id || q._id || idx;
                html += `<div class="item-row">
                    <div class="item-text">
                        <strong>${idx + 1}.</strong> ${q.question || 'سوال'}
                        <div style="font-size: 11px; opacity: 0.8; margin-top: 3px;">
                            ${(q.options || []).map((o, i) => `${i+1}. ${o}`).join(' | ')}
                        </div>
                    </div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="editQuizQuestion('${id}')"><i class="fas fa-edit"></i></button>
                        <button class="btn-delete" onclick="deleteQuizQuestion('${id}')"><i class="fas fa-trash"></i></button>
                    </div>
                </div>`;
            });
            container.innerHTML = html;
        };

        // ===== کوئز ایڈٹ =====
        window.editQuizQuestion = function(id) {
            const q = window.allQuizData.find(item => (item.id || item._id || '') == id);
            if (!q) return;
            
            window.editingQuizId = id;
            document.getElementById('qText').value = q.question || '';
            document.getElementById('opt1').value = (q.options && q.options[0]) || '';
            document.getElementById('opt2').value = (q.options && q.options[1]) || '';
            document.getElementById('opt3').value = (q.options && q.options[2]) || '';
            document.getElementById('opt4').value = (q.options && q.options[3]) || '';
            document.getElementById('correctAns').value = q.correctAnswer || q.correct || '';
            document.getElementById('quizEditBadge').style.display = 'inline-block';
            document.getElementById('quizSaveBtn').innerHTML = '<i class="fas fa-save"></i> تبدیلی محفوظ کریں';
            
            // فارم تک اسکرول
            document.getElementById('qText').scrollIntoView({ behavior: 'smooth', block: 'center' });
        };

        window.cancelQuizEdit = function() {
            window.editingQuizId = null;
            document.getElementById('qText').value = '';
            document.getElementById('opt1').value = '';
            document.getElementById('opt2').value = '';
            document.getElementById('opt3').value = '';
            document.getElementById('opt4').value = '';
            document.getElementById('correctAns').value = '';
            document.getElementById('quizEditBadge').style.display = 'none';
            document.getElementById('quizSaveBtn').innerHTML = '<i class="fas fa-save"></i> سوال محفوظ کریں';
        };

        // ===== ٹرانسلیٹر سرچ =====
        function searchTranslatorList() {
            const query = document.getElementById('translatorSearchInput').value.trim().toLowerCase();
            if (!window.allTranslatorData || window.allTranslatorData.length === 0) return;
            
            const filtered = query 
                ? window.allTranslatorData.filter(w => 
                    (w.word || '').toLowerCase().includes(query) ||
                    (w.translation || '').toLowerCase().includes(query) ||
                    (w.alternatives || '').toLowerCase().includes(query)
                  )
                : window.allTranslatorData;
            
            renderTranslatorList(filtered);
        }

        // ===== ٹرانسلیٹر لسٹ رینڈر =====
        window.renderTranslatorList = function(words) {
            const container = document.getElementById('translatorListContainer');
            if (!words || words.length === 0) {
                container.innerHTML = '<p style="text-align: center; opacity: 0.7;">کوئی لفظ نہیں ملا</p>';
                return;
            }
            let html = '';
            words.forEach((w, idx) => {
                const id = w.id || w._id || idx;
                html += `<div class="item-row">
                    <div class="item-text">
                        <strong>${idx + 1}.</strong> ${w.word || 'لفظ'} → ${w.translation || 'ترجمہ'}
                        <div style="font-size: 11px; opacity: 0.8; margin-top: 3px;">
                            جنس: ${w.gender || '-'} | متبادل: ${w.alternatives || '-'}
                        </div>
                    </div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="editTranslatorWord('${id}')"><i class="fas fa-edit"></i></button>
                        <button class="btn-delete" onclick="deleteTranslatorWord('${id}')"><i class="fas fa-trash"></i></button>
                    </div>
                </div>`;
            });
            container.innerHTML = html;
        };

        // ===== ٹرانسلیٹر ایڈٹ =====
        window.editTranslatorWord = function(id) {
            const w = window.allTranslatorData.find(item => (item.id || item._id || '') == id);
            if (!w) return;
            
            window.editingTranslatorId = id;
            document.getElementById('word').value = w.word || '';
            document.getElementById('translation').value = w.translation || '';
            document.getElementById('gender').value = w.gender || 'male';
            document.getElementById('alternatives').value = w.alternatives || '';
            document.getElementById('translatorEditBadge').style.display = 'inline-block';
            document.getElementById('translatorSaveBtn').innerHTML = '<i class="fas fa-save"></i> تبدیلی محفوظ کریں';
            
            document.getElementById('word').scrollIntoView({ behavior: 'smooth', block: 'center' });
        };

        window.cancelTranslatorEdit = function() {
            window.editingTranslatorId = null;
            document.getElementById('word').value = '';
            document.getElementById('translation').value = '';
            document.getElementById('gender').value = 'male';
            document.getElementById('alternatives').value = '';
            document.getElementById('translatorEditBadge').style.display = 'none';
            document.getElementById('translatorSaveBtn').innerHTML = '<i class="fas fa-save"></i> لفظ محفوظ کریں';
        };
    </script>
    
    <script type="module" src="firebase-init.js"></script>
    <script type="module" src="auth.js"></script>
</body>
</html>
