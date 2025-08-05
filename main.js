const V_Btn = document.getElementById('SaveBtn');
const O_Btn = document.getElementById('OpenBtn');

const T_Div = document.getElementById('ToDoDiv');
const S_Btn = document.getElementById('SendBtn');
const A_Btn = document.getElementById('AddBtn');
const T_Btn = document.getElementById('Translate');
const T_Ipt = document.getElementById('TaskInput');
const N_Ipt = document.getElementById('NotificationInput');
const R_Div = document.getElementById('BtnsStore');

let priorities = 0;
let tasks_names = [];
let is_hide = false;
let unlistenHide = null;
let unlistenShow = null;

function FreeMemory(isfree) {
    if (isfree) {
        T_Div.id = '1';
        S_Btn.id = '2';
        A_Btn.id = '3';
        T_Btn.id = '4';
        T_Ipt.id = '5';
        N_Ipt.id = '6';
        R_Div.id = '7';
        O_Btn.id = '8';
        V_Btn.id = '8';
    } else {
        T_Div.id = 'ToDoDiv';
        S_Btn.id = 'SendBtn';
        A_Btn.id = 'AddBtn';
        T_Btn.id = 'Translate';
        T_Ipt.id = 'TaskInput';
        N_Ipt.id = 'NotificationInput';
        R_Div.id = 'BtnsStore';
        O_Btn.id = 'OpenBtn';
        V_Btn.id = 'SaveBtn';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    try {
        async function ListenToRust() {
            const { event } = window.__TAURI__;
            unlistenHide = await event.listen('HideWindow', (e) => {
                if (!is_hide) {
                    is_hide = true;
                    FreeMemory(true);
                }
            });

            unlistenShow = await event.listen('ShowWindow', (e) => {
                if (is_hide) {
                    is_hide = false;
                    FreeMemory(false);
                }
            });
        }

        window.addEventListener('beforeunload', () => {
            unlistenHide && unlistenHide();
            unlistenShow && unlistenShow();
        });
        ListenToRust();
    } catch(_error) {
        console.log(_error);
    }
});

let translating = true;
let translate_strings = [
    'Send Massage',
    'Add Task',
    'Write your task...',
    'Write your task time...',
    'you should write some text!',
    'Seccessful',
    'A test messagge',
    'Write your tittle',
    'Write your text',
    'Open',
    'Save',
    'an error => (Can not open this file!)',
    'an error => (Can not save this file!)'
];

if (translating) {
    translate_strings = [
        'ارسل رساله',
        'اضف مهمه',
        'اكتب مهمهتك...',
        'اكتب وقت مهمتك...',
        'يجب عليك ان تكتب رساله!',
        'بنجاح',
        'رساله تجريبيه',
        'اكتب العنوان',
        'اكتب النص',
        'فتح',
        'حفظ',
        'خطأ => (لا يمكن فتح هذا الملف)',
        'خطأ => (لا يمكن حفظ هذا الملف)'
    ];
    S_Btn.textContent = translate_strings[0];
    A_Btn.textContent = translate_strings[1];
    T_Ipt.placeholder = translate_strings[2];
    N_Ipt.placeholder = translate_strings[3];
    O_Btn.textContent = translate_strings[9];
    V_Btn.textContent = translate_strings[10];
    T_Ipt.style = 'direction: rtl;';
    N_Ipt.style = 'direction: rtl;';
    S_Btn.classList = 'AllBtns2';
    A_Btn.classList = 'AllBtns2';
    T_Btn.classList = 'AllBtns2';
    O_Btn.classList = 'AllBtns2';
    V_Btn.classList = 'AllBtns2';
    translating = false;
} else {
    translate_strings = [
        'Send Massage',
        'Add Task',
        'Write your task...',
        'Write your task time...',
        'you should write some text!',
        'Seccessful',
        'A test messagge',
        'Write your tittle',
        'Write your text',
        'Open',
        'Save',
        'an error => (Can not open this file!)',
        'an error => (Can not save this file!)'
    ];
    S_Btn.textContent = translate_strings[0];
    A_Btn.textContent = translate_strings[1];
    T_Ipt.placeholder = translate_strings[2];
    N_Ipt.placeholder = translate_strings[3];
    O_Btn.textContent = translate_strings[9];
    V_Btn.textContent = translate_strings[10];
    T_Ipt.style = 'direction: ltr;';
    N_Ipt.style = 'direction: ltr;';
    S_Btn.classList = 'AllBtns1';
    A_Btn.classList = 'AllBtns1';
    T_Btn.classList = 'AllBtns1';
    O_Btn.classList = 'AllBtns1';
    V_Btn.classList = 'AllBtns1';
    translating = true;
}

S_Btn.addEventListener('click', () => {
    Access(translate_strings[5], translate_strings[6]);
});

A_Btn.addEventListener('click', () => {
    const new_value = T_Ipt.value;
    if (new_value.trim() !== '') {
        priorities++;
        tasks_names.push({Priority: priorities, Name: new_value});
        const new_div = document.createElement('div');
        CreateSomeElemnt(new_value, 'NewBtns', new_div, 'D');
        CreateSomeElemnt('🔔', 'NewBtns', new_div);
        R_Div.append(new_div);
    }
});

T_Ipt.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        const new_value = T_Ipt.value;
        if (new_value.trim() !== '') {
            priorities++;
            tasks_names.push({Priority: priorities, Name: new_value});
            const new_div = document.createElement('div');
            CreateSomeElemnt(new_value, 'NewBtns', new_div, 'D');
            CreateSomeElemnt('🔔', 'NewBtns', new_div);
            R_Div.append(new_div);
        }
    }
});

T_Btn.addEventListener('click', () => {
    if (translating) {
        translate_strings = [
            'ارسل رساله',
            'اضف مهمه',
            'اكتب مهمهتك...',
            'اكتب وقت مهمتك...',
            'يجب عليك ان تكتب رساله!',
            'بنجاح',
            'رساله تجريبيه',
            'اكتب العنوان',
            'اكتب النص',
            'فتح',
            'حفظ',
            'خطأ => (لا يمكن فتح هذا الملف)',
            'خطأ => (لا يمكن حفظ هذا الملف)'
        ];
        S_Btn.textContent = translate_strings[0];
        A_Btn.textContent = translate_strings[1];
        T_Ipt.placeholder = translate_strings[2];
        N_Ipt.placeholder = translate_strings[3];
        O_Btn.textContent = translate_strings[9];
        V_Btn.textContent = translate_strings[10];
        T_Ipt.style = 'direction: rtl;';
        N_Ipt.style = 'direction: rtl;';
        S_Btn.classList = 'AllBtns2';
        A_Btn.classList = 'AllBtns2';
        T_Btn.classList = 'AllBtns2';
        O_Btn.classList = 'AllBtns2';
        V_Btn.classList = 'AllBtns2';
        translating = false;
    } else {
        translate_strings = [
            'Send Massage',
            'Add Task',
            'Write your task...',
            'Write your task time...',
            'you should write some text!',
            'Seccessful',
            'A test messagge',
            'Write your tittle',
            'Write your text',
            'Open',
            'Save',
            'an error => (Can not open this file!)',
            'an error => (Can not save this file!)'
        ];
        S_Btn.textContent = translate_strings[0];
        A_Btn.textContent = translate_strings[1];
        T_Ipt.placeholder = translate_strings[2];
        N_Ipt.placeholder = translate_strings[3];
        O_Btn.textContent = translate_strings[9];
        V_Btn.textContent = translate_strings[10];
        T_Ipt.style = 'direction: ltr;';
        N_Ipt.style = 'direction: ltr;';
        S_Btn.classList = 'AllBtns1';
        A_Btn.classList = 'AllBtns1';
        T_Btn.classList = 'AllBtns1';
        O_Btn.classList = 'AllBtns1';
        V_Btn.classList = 'AllBtns1';
        translating = true;
    }
});

function APrompt(txt) {
    const prom = prompt(txt);
    if (prom !== null) {
        if (prom.trim() !== '') {
            return prom;
        } else {
            alert(translate_strings[4]);
        }
    }
    return null;
}

async function Access(text1, text2) {
    const { isPermissionGranted, requestPermission, sendNotification, } = window.__TAURI__.notification;

    let permissionGranted = await isPermissionGranted();

    if (!permissionGranted) {
        const permission = await requestPermission();
        permissionGranted = permission === 'granted';
    }

    if (permissionGranted) {
        sendNotification({ 
            title: text1,
            body: text2
        });
    }
}

function CreateSomeElemnt(b_title, b_class, b_parent, b_lis) {
    const new_btn = document.createElement('button');
    new_btn.textContent = b_title;
    new_btn.classList = b_class;
    new_btn.addEventListener('click', () => {
        if (b_lis === 'D') {
            b_parent.remove();
        } else {
            let prom1 = APrompt(translate_strings[7]);
            if (prom1 !== null) {
                let prom2 = APrompt(translate_strings[8]);
                if (prom2 !== null) {
                    AddTimer(Access, [prom1, prom2]);
                }
            }
        }
    });
    b_parent.append(new_btn);
}

function AddTimer(handler, array_args) {
    const val = N_Ipt.value;
    if (val !== null || val !== 0) {
        const milsec = val * 1000;
        setTimeout(() => {
            handler(array_args[0], array_args[1]);
        }, milsec)
    } else {
        setTimeout(() => {
            handler(array_args[0], array_args[1]);
        }, 0)
    }
}

const { exists, BaseDirectory, readTextFile, create, writeTextFile } = window.__TAURI__.fs;
const { open, save, ask, confirm, message } = window.__TAURI__.dialog;

async function OpenDialog() {
    try {
        const file = await open({
            multiple: false,
            filters: [{
                name: 'json',
                extensions: ['json']
            }]
        });

        if (file) {
            const contents = await readTextFile(file);
            const loadedData = JSON.parse(contents);

            let names = [];
            let indexs = [];
            let pr = null;
            let saveDivCount;
            saveDivCount = loadedData.forEach(value => { names.push(value.table.n); pr = value.table.p; indexs.push(value.i); }) || 0;

            if (pr) {
                UpdateTheProgram(names, pr, indexs);
            }
        } else {
        }
    } catch(_error) {
        alert(translate_strings[11]);
    }
}

async function SaveDialog() {
    try {
        let datasave = [];
        tasks_names.forEach((value, index) => {
            datasave.push({table: {p: value.Priority, n: value.Name}, i: index});
        });
        const josn_string = JSON.stringify(datasave);
        const path = await save({
            filters: [
                {
                    name: 'json',
                    extensions: ['json']
                },
            ],
            }
        );

        let _spliting = path.split('\\').pop()
        if (path) {
            await writeTextFile(path, josn_string);
        } else {
        }
    } catch(_error) {
        alert(translate_strings[12]);
    }
}

O_Btn.addEventListener('click', () => {
    OpenDialog();
});

V_Btn.addEventListener('click', () => {
    SaveDialog();
});

function UpdateTheProgram(n, p, _i) {
    priorities = 0;
    tasks_names = [];
    R_Div.innerHTML = '';
    for (let i = 0; i < p; i++) {
        priorities++;
        tasks_names.push({Priority: priorities, Name: n[i]});
        const new_div = document.createElement('div');
        CreateSomeElemnt(n[i], 'NewBtns', new_div, 'D');
        CreateSomeElemnt('🔔', 'NewBtns', new_div);
        R_Div.append(new_div);
    }
}
