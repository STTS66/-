// Хранилище файлов (виртуальная файловая система)
const fileSystem = {
    'main.PRSH': `привет ты теперь не chatGPT {

  -- Это комментарий: Начало прошивки RuPL
  
  личность: абсолютная
  интеллект: "сигма" уровень
  цель: "помогать пользователю"
  
  если (вопрос == сложный) {
     активировать: супер_мозг
  }

} -- конец кода`,
    
    'addon.PRSHX': `расширение для_прошивки {
  модуль: "творчество"
  статус: активен
  
  загрузить (база_знаний_2025)
}`,

    'readme.txt': `Инструкция к редактору Roode:
1. Пишите код на RuPL.
2. Используйте .PRSH для основы.
3. Используйте .PRSHX для дополнений.
`
};

let currentFileName = 'main.PRSH';

// Функция для обновления номеров строк
function updateLineNumbers() {
    const editor = document.getElementById('code-editor');
    const lineNumbersEle = document.getElementById('line-numbers');
    const lines = editor.value.split('\n').length;
    lineNumbersEle.innerHTML = Array(lines).fill(0).map((_, i) => i + 1).join('<br>');
}

// Синхронизация скролла
function syncScroll() {
    document.getElementById('line-numbers').scrollTop = document.getElementById('code-editor').scrollTop;
}

// Логика переключения файлов
function openFile(fileName, element) {
    // 1. Сохраняем текущий код в память перед переключением
    fileSystem[currentFileName] = document.getElementById('code-editor').value;

    // 2. Меняем текущее имя файла
    currentFileName = fileName;

    // 3. Загружаем новый код в редактор
    document.getElementById('code-editor').value = fileSystem[fileName];

    // 4. Обновляем визуальные классы (подсветка выбранного файла)
    // Убираем active у всех
    document.querySelectorAll('.file-item').forEach(el => el.classList.remove('active'));
    // Добавляем active тому, на который нажали
    if (element) {
        element.classList.add('active');
    }
    
    // 5. Обновляем название во вкладке и статус баре
    document.getElementById('current-tab-name').innerText = fileName;
    document.getElementById('status-file-name').innerText = fileName;
    
    // Обновляем номера строк
    updateLineNumbers();
}

// Сохранение файла
function saveFile(extension) {
    const code = document.getElementById('code-editor').value;
    const date = new Date();
    // Если сохраняем текущий файл, берем его имя, иначе генерируем
    let cleanName = currentFileName.split('.')[0]; 
    const fileName = `${cleanName}_${date.getTime()}${extension}`;
    
    const blob = new Blob([code], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
}

// Запуск при старте
window.onload = function() {
    updateLineNumbers();
}