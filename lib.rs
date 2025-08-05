// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
// use std::rc::Rc;
use std::sync::{Arc, Mutex};
use std::thread;
use tauri::{
    menu::{Menu, MenuItem},
    path::BaseDirectory,
    tray::TrayIconBuilder,
    AppHandle,
    Emitter,
    Manager,
    Window,
    WindowEvent, //, PathResolver
};
use tauri_plugin_fs::FsExt;
// use tauri_plugin_path::{PathExt, BaseDirectory};
// use std::time::Duration;
#[allow(dead_code)]
struct AppState {
    background_mode: Arc<Mutex<bool>>,
    background_tasks: Arc<Mutex<Vec<thread::JoinHandle<()>>>>,
}
use tauri_plugin_dialog::DialogExt;

// use tauri_plugin_fs::{FsExt, BaseDirectory}; // (1)
// use tauri_plugin_path::PathExt; // (2)

// #[cfg_attr(mobile, tauri::mobile_entry_point)] // (3)
// pub fn run() { // (4)
//     tauri::Builder::default() .plugin(tauri_plugin_dialog::init()) // (5)
//         .plugin(tauri_plugin_fs::init()) // (6)
//         .setup(|app| { // (7)
//             let scope = app.fs_scope(); // (8)

//             // هنا تحدد الصلاحيات للمجلدات
//             // هذا يسمح بالوصول إلى مجلد AppData الخاص بتطبيقك وكل ما بداخله
//             // (true تعني السماح بالوصول للمجلدات الفرعية)
//             scope.allow_directory(BaseDirectory::AppData, true); // (9)

//             // إذا كنت تريد السماح بمجلدات أخرى محددة، يمكنك إضافتها هنا
//             // مثال: السماح بمجلد "MyCustomFolder" داخل مجلد المستندات
//             // let documents_dir = app.path().resolve("MyCustomFolder", BaseDirectory::Document)?;
//             // scope.allow_directory(&documents_dir, true);

//             dbg!(scope.allowed()); // (10)

//             Ok(()) // (11)
//           })
//          .run(tauri::generate_context!()) // (12)
//          .expect("error while running tauri application"); // (13)
// }

// use serde::{Serialize, Deserialize};
// use std::fs;
// use std::path::PathBuf;
// use std::collections::HashMap;

// #[derive(Debug, Serialize, Deserialize)]
// struct Task {
//     id: u32,
//     content: String,
//     completed: bool,
// }

// #[derive(Debug, Serialize, Deserialize)]
// struct AppData {
//     tasks: Vec<Task>,
//     settings: HashMap<String, String>,
// }

// #[tauri::command]
// async fn save_tasks(handle: AppHandle, tasks: String) -> Result<(), String> {
//     // استخدام path_resolver الجديد في Tauri 2
//     let app_data_dir = handle.path()
//         .app_data_dir()
//         .ok_or("فشل في الحصول على مجلد البيانات")?;

//     fs::create_dir_all(&app_data_dir).map_err(|e| e.to_string())?;

//     let file_path = app_data_dir.join("tasks.json");
//     fs::write(&file_path, tasks).map_err(|e| e.to_string())
// }

// #[tauri::command]
// async fn open_tasks(handle: AppHandle) -> Result<String, String> {
//     // استخدام path_resolver الجديد في Tauri 2
//     let app_data_dir = handle.path()
//         .app_data_dir()
//         .ok_or("فشل في الحصول على مجلد البيانات")?;

//     let file_path = app_data_dir.join("tasks.json");

//     if file_path.exists() {
//         fs::read_to_string(&file_path).map_err(|e| e.to_string())
//     } else {
//         Ok("{\"tasks\":[],\"settings\":{\"theme\":\"dark\"}}".to_string())
//     }
// }

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn message(msg: &str) -> String {
    format!("Hi {}!, Welcome to tauri!", msg)
}

#[allow(dead_code)]
#[tauri::command]
fn calculate(nbr: i64, nbr2: i64, tpe: &str) -> i64 {
    let mut result = nbr; // 1. إنشاء متغير قابل للتعديل

    if tpe == "s" {
        // 2. استخدام اقتباسات مزدوجة للسلسلة
        result -= nbr2;
    } else if tpe == "p" {
        result += nbr2;
    } else if tpe == "m" {
        result *= nbr2;
    } else if tpe == "d" {
        result /= nbr2; // 3. سيتم اقتطاع الكسور (لأن النوع i64)
    }

    result // 4. إرجاع النتيجة بشكل صحيح
}

#[allow(dead_code)]
fn send_notification(app_handle: &AppHandle, title: &str, message: &str) {
    if let Some(window) = app_handle.get_webview_window("main") {
        let _ = window.emit(
            "custom-notification",
            serde_json::json!({
                "title": title,
                "message": message
            }),
        );
    }
}

// #[tauri::command]
// fn calculate(nbr: i64, tpe: &str) -> i64 {
//     match tpe { // أفضل للمطابقة النمطية
//         "s" => nbr - 15,
//         "p" => nbr + 15,
//         "m" => nbr * 15,
//         "d" => nbr / 15,
//         _ => nbr // التعامل مع الحالات غير المعروفة
//     } // لا حاجة لمتغير قابل للتعديل
// }

// tauri::Builder::default()
// plugin(tauri_plugin_fs::init())
//     .plugin(tauri_plugin_notification::init())
//     .setup(|app| {
//         use tauri_plugin_notification::NotificationExt;
//         app.notification()
//             .builder()
//             .title("Tauri")
//             .body("Tauri is awesome")
//             .show()
//             .unwrap();
//
//         Ok(())
//     })
//     .run(tauri::generate_context!())
//     .expect("error while running tauri application");

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        // .setup(|app| {
        //     let quit_i = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
        //     let show_i = MenuItem::with_id(app, "show", "Show", true, None::<&str>)?;
        //     let menu = Menu::with_items(app, &[&quit_i, &show_i])?;
        //     let _tray = TrayIconBuilder::new()
        //         .icon(app.default_window_icon().unwrap().clone())
        //         .menu(&menu)
        //         // .menu_on_left_click(true)
        //         .on_menu_event(|app, event| match event.id.as_ref() {
        //             "quit" => {
        //             // println!("quit menu item was clicked");
        //             app.exit(0);
        //             }
        //             "show" => {
        //                 app.show_menu().expect("Got an error");
        //             }
        //             _ => {}
        //         })
        //         .build(app)?;
        //     Ok(())
        // })
        .setup(|app| {
            use tauri_plugin_notification::NotificationExt;
            app.notification();

            if let Some(main_window) = app.get_webview_window("main") {
                let window_clone = main_window.clone();

                main_window.on_window_event(move |event| {
                    if let WindowEvent::CloseRequested { api, .. } = event {
                        api.prevent_close();
                        let _ = window_clone.hide();

                        // إرسال الحدث باستخدام Emitter
                        let _ = window_clone.emit("HideWindow", ());
                    }
                });
            }

            // let _app_handle = app.handle().clone();
            app.manage(AppState {
                background_mode: Arc::new(Mutex::new(false)),
                background_tasks: Arc::new(Mutex::new(Vec::new())),
            });

            let quit_i = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
            let show_i = MenuItem::with_id(app, "show", "Show", true, None::<&str>)?;
            let menu = Menu::with_items(app, &[&quit_i, &show_i])?;

            let _tray = TrayIconBuilder::new()
                .icon(app.default_window_icon().unwrap().clone())
                .menu(&menu)
                .on_menu_event(|app, event| match event.id.as_ref() {
                    "quit" => app.exit(0),
                    "show" => {
                        if let Some(window) = app.get_webview_window("main") {
                            let _ = window.show();
                            let _ = window.set_focus();
                            let _ = window.emit("ShowWindow", ());
                        }
                    }
                    _ => {}
                })
                .build(app)?;

            // 2. إدارة زر الإغلاق الأصلي (X)
            // if let Some(main_window) = app.get_webview_window("main") {
            //     // استنساخ النافذة باستخدام Rc
            //     let window_rc = Rc::new(main_window);
            //     let window_clone = Rc::clone(&window_rc);
            //
            //     window_rc.on_window_event(move |event| {
            //         if let WindowEvent::CloseRequested { api, .. } = event {
            //             api.prevent_close();
            //
            //             // إخفاء النافذة
            //             let _ = window_clone.hide();
            //
            //             println!("تم إخفاء التطبيق في الخلفية");
            //         }
            //     });
            // }

            // if let Some(main_window) = app.get_webview_window("main") {
            //     let window_clone = main_window.clone();
            //
            //     main_window.on_window_event(move |event| {
            //         if let WindowEvent::CloseRequested { api, .. } = event {
            //             api.prevent_close();
            //             let _ = window_clone.hide();
            //         }
            //     });
            // }
            let scope = app.fs_scope();
            scope
                .allow_directory("/Users", true)
                .expect("Can not work!");
            // scope.allow_directory(BaseDirectory::AppData, true);
            // scope.allow_directory(BaseDirectory::Home, true);
            // scope.allow_directory(BaseDirectory::Document, true);

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![greet, message, calculate])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
