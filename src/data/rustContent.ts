import type {
  AdvancedTopic,
  ComparisonCategory,
  ComparisonRow,
  DeployTab,
  FundamentalTopic,
  NavPart,
  ProjectCodeStep,
  ProjectTreeNode,
  SideBySideExample,
} from '../types/content'

export const NAV_PARTS: NavPart[] = [
  {
    id: 'part-1',
    badge: 'PHẦN 1',
    title: 'Rust Fundamentals',
    subtitle: 'Nền tảng bắt buộc & mô hình bộ nhớ',
    items: [
      { id: 'f1-variables', title: '1. Biến & Tính bất biến', shortTitle: 'Biến & Immutability' },
      { id: 'f2-ownership', title: '2. Ownership, Borrowing & Lifetime', shortTitle: 'Ownership & Lifetime' },
      { id: 'f3-struct-enum', title: '3. Struct, Enum & Pattern Matching', shortTitle: 'Struct, Enum & Match' },
      { id: 'f4-error-option', title: '4. Option<T>, Result<T, E> & ?', shortTitle: 'Option & Result' },
      { id: 'f5-modules-cargo', title: '5. Hệ thống Module & Cargo', shortTitle: 'Module & Cargo' },
    ],
  },
  {
    id: 'part-2',
    badge: 'PHẦN 2',
    title: 'Rust Advanced',
    subtitle: 'Kiến thức cốt lõi cho hệ thống thực tế',
    items: [
      { id: 'a1-traits-generics', title: '1. Traits, Generics & Dispatch', shortTitle: 'Traits & Dispatch' },
      { id: 'a2-smart-pointers', title: '2. Smart Pointers & Concurrency', shortTitle: 'Smart Pointers & Mutex' },
      { id: 'a3-async-runtime', title: '3. Async/Await, Tokio & WASM', shortTitle: 'Async & Runtime' },
      { id: 'a4-iterators-closures', title: '4. Iterators, Closures & Zero-cost', shortTitle: 'Iterators & Closures' },
      { id: 'a5-prod-errors', title: '5. Error Handling chuẩn Production', shortTitle: 'thiserror & anyhow' },
    ],
  },
  {
    id: 'part-3',
    badge: 'PHẦN 3',
    title: 'Rust vs C# / .NET',
    subtitle: 'Bảng chuyển đổi tư duy & so sánh trực quan',
    items: [
      { id: 'c1-comparison-table', title: 'Bảng so sánh 12 khía cạnh cốt lõi', shortTitle: 'Bảng so sánh 12 tiêu chí' },
      { id: 'c2-example-order-status', title: 'Ví dụ 1: Mô hình hóa OrderStatus', shortTitle: 'Ví dụ 1: OrderStatus' },
      { id: 'c3-example-api-endpoint', title: 'Ví dụ 2: API Endpoint chuẩn hóa', shortTitle: 'Ví dụ 2: API Endpoint' },
    ],
  },
  {
    id: 'part-4',
    badge: 'PHẦN 4',
    title: 'Project API Thực Tế',
    subtitle: 'Triển khai End-to-End & Deploy Production',
    items: [
      { id: 'p1-architecture', title: '1. Kiến trúc Single-Crate theo Feature', shortTitle: 'Cây thư mục dự án' },
      { id: 'p2-core-building-blocks', title: '2. Các mảnh ghép cốt lõi (Code đầy đủ)', shortTitle: 'Code Production API' },
      { id: 'p3-deployment', title: '3. Deploy: Docker vs Cloudflare Workers', shortTitle: 'Docker & Cloudflare' },
    ],
  },
]

export const FUNDAMENTAL_MINDMAP = [
  {
    step: '01',
    title: 'Immutable by Default',
    desc: 'Mọi biến đều bất biến trừ khi bạn chủ động gắn `mut`. Giảm lỗi side-effect ngay từ lúc viết code.',
    targetId: 'f1-variables',
  },
  {
    step: '02',
    title: 'Ownership & Borrow Checker',
    desc: 'Không Garbage Collector. Trình biên dịch kiểm chứng quyền sở hữu bộ nhớ tại compile-time.',
    targetId: 'f2-ownership',
  },
  {
    step: '03',
    title: 'Algebraic Data Types',
    desc: 'Tách dữ liệu (`struct`) khỏi hành vi (`impl`), dùng `enum` + `match` để loại bỏ trạng thái bất hợp lệ.',
    targetId: 'f3-struct-enum',
  },
  {
    step: '04',
    title: 'No Null, No Exception',
    desc: 'Mọi trường hợp thiếu dữ liệu hoặc lỗi đều hiện rõ trên chữ ký hàm qua `Option<T>` và `Result<T, E>`.',
    targetId: 'f4-error-option',
  },
  {
    step: '05',
    title: 'Cargo Ecosystem',
    desc: 'Một công cụ duy nhất thay thế `dotnet CLI`, `.csproj`, MSBuild và NuGet cho build, test, format và lint.',
    targetId: 'f5-modules-cargo',
  },
]

export const FUNDAMENTAL_TOPICS: FundamentalTopic[] = [
  {
    id: 'f1-variables',
    number: '1.1',
    title: 'Biến & Tính bất biến (Variables & Immutability)',
    summary:
      'Trong C#, biến mặc định có thể thay đổi giá trị (mutable) trừ khi thêm `readonly` hoặc `const`. Rust đảo ngược hoàn toàn: mọi biến `let` đều bất biến mặc định — bạn phải tuyên bố rõ ý định thay đổi bằng `let mut`.',
    dotnetBridge:
      'Hãy xem `let` giống như một biến cục bộ `readonly` mặc định trong C#, còn `let mut` tương đương `var` thông thường. `const` trong Rust bắt buộc ghi rõ kiểu dữ liệu và phải tính được ngay tại compile-time.',
    keyPoints: [
      {
        label: 'let',
        title: 'Bất biến mặc định',
        description:
          'Không thể gán lại giá trị sau khi khởi tạo. Trình biên dịch báo lỗi ngay nếu bạn vô tình mutate dữ liệu.',
        dotnetAnalog: 'Gần giống biến cục bộ readonly / record init-only',
        accent: 'orange',
      },
      {
        label: 'let mut',
        title: 'Khả biến có chủ đích',
        description:
          'Cho phép thay đổi giá trị nhưng vẫn giữ nguyên kiểu dữ liệu. Rất dễ nhận ra đâu là trạng thái thay đổi khi đọc code.',
        dotnetAnalog: 'var x = 10; x = 20;',
        accent: 'emerald',
      },
      {
        label: 'const',
        title: 'Hằng số Compile-time',
        description:
          'Bắt buộc khai báo kiểu tường minh (VD: `u32`), viết hoa `SCREAMING_SNAKE_CASE`, có thể đặt ở scope global.',
        dotnetAnalog: 'const int MaxRetryCount = 3;',
        accent: 'sky',
      },
      {
        label: 'Shadowing',
        title: 'Che bóng biến (Tái khai báo `let`)',
        description:
          'Cho phép dùng lại tên biến cũ để biến đổi dữ liệu sang kiểu mới (VD: `String` → `usize`) mà không cần đặt tên `raw_input`, `parsed_input`.',
        dotnetAnalog: 'C# không cho phép khai báo trùng tên biến trong cùng scope',
        accent: 'violet',
      },
    ],
    code: {
      title: 'Biến, tính bất biến và Shadowing chạy được',
      filename: 'src/bin/variables.rs',
      language: 'rust',
      code: `const MAX_CONNECTIONS: u32 = 100;

fn main() {
    // 1. Bất biến mặc định (immutable)
    let service_name = "order-api";
    // service_name = "billing"; // Lỗi biên dịch: cannot assign twice to immutable variable

    // 2. Khả biến tường minh (mutable)
    let mut retry_count = 0;
    retry_count += 1;

    // 3. Shadowing: tái sử dụng tên biến, thậm chí đổi sang kiểu dữ liệu khác
    let port = "8080"; // kiểu &str
    let port: u16 = port.trim().parse().expect("PORT phải là số nguyên 16-bit");

    println!(
        "Service={service_name}, Port={port}, Retries={retry_count}, MaxConn={MAX_CONNECTIONS}"
    );
}`,
      caption: 'Shadowing tạo ra một binding mới bất biến, khác hoàn toàn với `mut` vốn chỉ ghi đè giá trị cùng kiểu.',
    },
  },
  {
    id: 'f2-ownership',
    number: '1.2',
    title: 'Ownership, Borrowing & Lifetime (Cốt lõi của Rust)',
    summary:
      'Đây là khái niệm quan trọng nhất khi chuyển từ C#/.NET sang Rust. Thay vì dùng Garbage Collector quét Heap lúc runtime (gây GC pause), Rust dùng hệ thống Ownership để xác định chính xác thời điểm giải phóng bộ nhớ (`Drop`) ngay khi biên dịch.',
    dotnetBridge:
      'C# dùng `IDisposable` + `using` cho tài nguyên unmanaged và GC cho mọi object trên Heap. Rust áp dụng cơ chế tương tự `using` (RAII) tự động cho **mọi giá trị** — khi chủ sở hữu (owner) ra khỏi scope, vùng nhớ tự động được giải phóng tức thì.',
    hasOwnershipDiagram: true,
    keyPoints: [
      {
        label: '3 Quy tắc Ownership',
        title: 'Chủ sở hữu duy nhất & Move vs Copy',
        description:
          '(1) Mỗi giá trị có đúng 1 owner. (2) Tại một thời điểm chỉ có 1 owner. (3) Khi owner ra khỏi scope, giá trị bị `drop`. Kiểu nguyên thủy trên Stack (`i32`, `bool`, `f64`) implement `Copy`; kiểu sở hữu Heap (`String`, `Vec<T>`) sẽ **Move** quyền sở hữu khi gán.',
        dotnetAnalog: 'Khác C#: gán `var b = a` với class chỉ copy reference, còn Rust `let b = a` chuyển hẳn quyền sở hữu và vô hiệu hóa `a`.',
        accent: 'orange',
      },
      {
        label: '&T vs &mut T',
        title: 'Borrowing — Aliasing XOR Mutability',
        description:
          'Để dùng dữ liệu mà không tước quyền sở hữu, ta mượn (borrow) qua reference: **hoặc** có vô số `&T` (đọc song song), **hoặc** có duy nhất 1 `&mut T` (ghi độc quyền) tại một thời điểm — không bao giờ tồn tại cả hai cùng lúc.',
        dotnetAnalog: 'Tương tự `ReaderWriterLockSlim` nhưng được ép buộc ở **compile-time** với 0 chi phí runtime!',
        accent: 'emerald',
      },
      {
        label: "Lifetime ('a, 'static)",
        title: 'Thời gian sống của Reference — Hiểu đơn giản',
        description:
          "Lifetime KHÔNG làm dữ liệu sống lâu hơn. Annotation `'a` chỉ là nhãn giúp Borrow Checker biết: *\"Reference trả về sống tối đa bằng reference đầu vào ngắn nhất\"*, ngăn triệt để lỗi dangling pointer. `'static` nghĩa là dữ liệu sống suốt vòng đời chương trình (như string literal `&'static str`).",
        dotnetAnalog: 'Giống `ref struct` / `Span<T>` bị giới hạn scope trong C# hiện đại nhưng áp dụng toàn ngôn ngữ.',
        accent: 'violet',
      },
    ],
    code: {
      title: 'Move, Copy, Borrowing (&T / &mut T) và Lifetime thực tế',
      filename: 'src/bin/ownership.rs',
      language: 'rust',
      code: `fn main() {
    // --- 1. COPY (Stack) vs MOVE (Heap) ---
    let amount: i64 = 500_000;
    let copied_amount = amount; // i64 implement Copy -> cả hai đều dùng được
    println!("amount={amount}, copied={copied_amount}");

    let sku = String::from("SKU-RUST-01");
    let moved_sku = sku; // Move quyền sở hữu vùng nhớ Heap từ sku sang moved_sku
    // println!("{sku}"); // LỖI BIÊN DỊCH: value borrowed here after move

    // --- 2. BORROWING: Nhiều &T (đọc) XOR Một &mut T (ghi) ---
    let mut note = String::from("Giao giờ hành chính");
    let r1 = &note;
    let r2 = &note;
    println!("Đọc song song: '{r1}' | '{r2}'");
    // Từ dòng này r1, r2 không còn được dùng (Non-Lexical Lifetimes), nên được phép mượn &mut:
    append_tag(&mut note, " [VIP]");
    println!("Sau khi ghi: {note}");

    // --- 3. LIFETIME ('a): Đảm bảo reference trả về không sống lâu hơn input ---
    let selected = longest_code(&moved_sku, "SKU-DEFAULT");
    println!("Mã dài hơn: {selected}");
}

fn append_tag(target: &mut String, tag: &str) {
    target.push_str(tag);
}

// 'a khẳng định chuỗi &str trả về chỉ hợp lệ chừng nào cả a và b còn hợp lệ
fn longest_code<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}`,
      caption: 'Trong 90% trường hợp, Rust tự suy luận Lifetime (Lifetime Elision). Bạn chỉ cần ghi `\'a` khi một hàm nhận nhiều reference và trả về một reference.',
    },
    callout: {
      type: 'dotnet',
      title: 'Mẹo cho lập trình viên C# khi mới gặp Borrow Checker',
      content:
        'Đừng cố đặt reference (`&\'a str`) vào bên trong `struct` DTO hoặc domain model ở giai đoạn đầu — hãy dùng kiểu sở hữu (`String`, `Vec<T>`) cho struct dữ liệu và chỉ dùng `&str`, `&[T]` ở tham số hàm. Cách này giúp code sạch, tránh rối lifetime không cần thiết.',
    },
  },
  {
    id: 'f3-struct-enum',
    number: '1.3',
    title: 'Struct, Enum & Pattern Matching',
    summary:
      'Rust không có `class` và không có kế thừa dữ liệu (inheritance). Thay vào đó, Rust tách rạch ròi cấu trúc dữ liệu (`struct`) và hành vi (`impl`), kết hợp cùng `enum` mang dữ liệu (Algebraic Data Types) để biến lỗi logic thành lỗi biên dịch.',
    dotnetBridge:
      'Thay vì tạo `class BasePayment` rồi kế thừa `CardPayment`, `BankTransferPayment` với hàng loạt thuộc tính nullable, trong Rust bạn định nghĩa một `enum PaymentMethod` liệt kê khép kín mọi biến thể — trình biên dịch bắt buộc `match` xử lý đủ 100% trường hợp.',
    keyPoints: [
      {
        label: 'struct + impl',
        title: 'Tách biệt Dữ liệu & Hành vi',
        description:
          '`struct` chỉ chứa fields. Các method (`&self`, `&mut self`, `self`) và hàm khởi tạo (`Self::new`) nằm trong khối `impl`. Hỗ trợ derive macro (`#[derive(Debug, Clone, PartialEq)]`).',
        dotnetAnalog: 'Gần giống `record struct` + extension methods tách riêng',
        accent: 'orange',
      },
      {
        label: 'Algebraic Enum',
        title: 'Make Illegal States Unrepresentable',
        description:
          'Mỗi variant của `enum` trong Rust có thể mang theo dữ liệu riêng biệt (tuple hoặc struct). Trạng thái nào chỉ mang đúng dữ liệu hợp lệ của trạng thái đó.',
        dotnetAnalog: 'Mạnh hơn `enum` C# rất nhiều (tương đương Discriminated Unions trong F#)',
        accent: 'violet',
      },
      {
        label: 'Exhaustive match',
        title: 'Pattern Matching triệt để',
        description:
          'Khi bạn thêm một variant mới vào `enum`, mọi câu lệnh `match` trên toàn codebase chưa xử lý variant đó sẽ báo lỗi biên dịch ngay lập tức.',
        dotnetAnalog: 'Nâng cấp toàn diện của `switch expression` trong C# 12 với kiểm tra vét cạn nghiêm ngặt',
        accent: 'sky',
      },
    ],
    code: {
      title: 'Struct, Impl và Algebraic Enum với Exhaustive Match',
      filename: 'src/bin/domain_model.rs',
      language: 'rust',
      code: `#[derive(Debug, Clone)]
struct Invoice {
    id: String,
    subtotal_vnd: u64,
    payment: PaymentMethod,
}

// Mỗi biến thể mang chính xác dữ liệu nó cần — không thể tồn tại trường hợp "thừa/thiếu"
#[derive(Debug, Clone)]
enum PaymentMethod {
    CashOnDelivery,
    BankTransfer { bank_code: String, reference_no: String },
    Card { last4: String, fee_bps: u64 },
}

impl Invoice {
    fn new(id: impl Into<String>, subtotal_vnd: u64, payment: PaymentMethod) -> Self {
        Self {
            id: id.into(),
            subtotal_vnd,
            payment,
        }
    }

    fn total_payable(&self) -> u64 {
        match &self.payment {
            PaymentMethod::CashOnDelivery => self.subtotal_vnd + 15_000,
            PaymentMethod::BankTransfer { .. } => self.subtotal_vnd,
            PaymentMethod::Card { fee_bps, .. } => {
                self.subtotal_vnd + (self.subtotal_vnd * fee_bps / 10_000)
            }
        }
    }
}

fn main() {
    let inv = Invoice::new(
        "INV-2026-001",
        1_000_000,
        PaymentMethod::Card {
            last4: "4242".to_string(),
            fee_bps: 180, // 1.8%
        },
    );

    println!("Hóa đơn {} cần thanh toán: {} VND", inv.id, inv.total_payable());
}`,
    },
  },
  {
    id: 'f4-error-option',
    number: '1.4',
    title: 'Xử lý lỗi & Giá trị rỗng: Option<T>, Result<T, E> và toán tử ?',
    summary:
      'Rust loại bỏ hoàn toàn hai nguồn lỗi kinh điển nhất trong hệ thống backend: `NullReferenceException` và `Unhandled Exception`. Thiếu dữ liệu là `Option<T>`, thất bại có thể phục hồi là `Result<T, E>`.',
    dotnetBridge:
      'Trong C#, một hàm `User GetUser(int id)` có thể ngầm trả về `null` hoặc ném `SqlException` mà chữ ký hàm không hề báo trước. Trong Rust, nhìn chữ ký `fn get_user(id: u64) -> Result<Option<User>, DbError>` là bạn biết chính xác mọi kịch bản có thể xảy ra.',
    keyPoints: [
      {
        label: 'Option<T>',
        title: 'Không có `null`',
        description:
          'Chỉ có hai trạng thái `Some(value)` hoặc `None`. Bạn buộc phải kiểm tra trước khi lấy `T` bên trong bằng `match`, `if let`, hoặc combinators (`.map()`, `.unwrap_or_default()`).',
        dotnetAnalog: 'Thay thế `T?` / `Nullable<T>` nhưng an toàn tuyệt đối (không thể bỏ qua warning)',
        accent: 'sky',
      },
      {
        label: 'Result<T, E> & ?',
        title: 'Errors as Values',
        description:
          'Hàm trả về `Ok(T)` hoặc `Err(E)`. Toán tử `?` giải nén `Ok(v)` hoặc lập tức `return Err(e.into())` lên hàm gọi — gọn gàng hơn `try/catch` rất nhiều.',
        dotnetAnalog: 'Giống Result Pattern (`OneOf`/`FluentResults`) nhưng được tích hợp sẵn ở cấp ngôn ngữ',
        accent: 'emerald',
      },
      {
        label: 'Quy tắc vàng',
        title: 'Cấm `.unwrap()` trong Production',
        description:
          '`.unwrap()` sẽ làm sập (panic) luồng xử lý nếu gặp `None`/`Err`. Trong production API, luôn lan truyền lỗi bằng `?`, xử lý bằng `match`, hoặc trả về giá trị mặc định an toàn.',
        dotnetAnalog: 'Giống việc tránh ép kiểu `.Value` / toán tử `!` (null-forgiving) mù quáng trong C#',
        accent: 'rose',
      },
    ],
    code: {
      title: 'Kết hợp Option<T>, Result<T, E> và toán tử ? sạch chuẩn Production',
      filename: 'src/bin/error_handling.rs',
      language: 'rust',
      code: `use std::collections::HashMap;

#[derive(Debug)]
enum PricingError {
    EmptyCoupon,
    CouponNotFound(String),
    InvalidDiscount(u8),
}

fn find_coupon<'a>(store: &'a HashMap<&str, u8>, code: &str) -> Option<u8> {
    store.get(code).copied()
}

fn calculate_final_price(
    store: &HashMap<&str, u8>,
    base_price: u64,
    coupon_code: Option<&str>,
) -> Result<u64, PricingError> {
    // Nếu không nhập coupon -> giữ nguyên giá (xử lý Option an toàn)
    let Some(raw_code) = coupon_code else {
        return Ok(base_price);
    };

    let code = raw_code.trim();
    if code.is_empty() {
        return Err(PricingError::EmptyCoupon);
    }

    // Chuyển Option -> Result bằng .ok_or_else() rồi lan truyền lỗi bằng toán tử ?
    let discount_pct = find_coupon(store, code)
        .ok_or_else(|| PricingError::CouponNotFound(code.to_string()))?;

    if discount_pct > 80 {
        return Err(PricingError::InvalidDiscount(discount_pct));
    }

    Ok(base_price - (base_price * u64::from(discount_pct) / 100))
}

fn main() {
    let coupons = HashMap::from([("RUST20", 20_u8), ("VIP50", 50_u8)]);

    match calculate_final_price(&coupons, 500_000, Some("RUST20")) {
        Ok(total) => println!("Giá sau giảm: {total} VND"),
        Err(err) => eprintln!("Không thể áp mã giảm giá: {err:?}"),
    }
}`,
    },
    callout: {
      type: 'rule',
      title: 'Quy tắc vàng Production: Không `.unwrap()` — Bật Clippy kiểm soát tự động',
      content:
        'Chỉ dùng `.unwrap()` trong unit tests (`#[cfg(test)]`). Với các bất biến chắc chắn đúng tại compile-time (VD: regex cố định), dùng `.expect("lý do bất biến")`. Bạn có thể gắn `#![deny(clippy::unwrap_used)]` ở đầu `src/lib.rs` để CI/CD chặn đứng mọi `.unwrap()` trong code production.',
    },
  },
  {
    id: 'f5-modules-cargo',
    number: '1.5',
    title: 'Hệ thống Module & Cargo',
    summary:
      'Nếu .NET có `.csproj`, `.sln`, NuGet và `dotnet CLI`, thì Rust gộp tất cả vào **Cargo** và tệp cấu hình `Cargo.toml`. Hệ thống module của Rust mặc định là **private** — bạn phải tường minh mở quyền bằng `pub` hoặc `pub(crate)`.',
    dotnetBridge:
      'Khác biệt hay gây bỡ ngỡ nhất cho dev C#: tạo một file `.rs` mới KHÔNG tự động làm nó được biên dịch. Bạn phải khai báo `mod ten_module;` trong `lib.rs` hoặc `main.rs` để gắn nó vào cây module (module tree).',
    keyPoints: [
      {
        label: 'Cargo.toml',
        title: 'Trái tim dự án (Thay .csproj + NuGet)',
        description:
          'Quản lý metadata, dependencies từ `crates.io`, feature flags, workspace multi-crate và cấu hình tối ưu `[profile.release]`. `Cargo.lock` khóa chặt version như `packages.lock.json`.',
        dotnetAnalog: '.csproj + Directory.Packages.props + NuGet',
        accent: 'orange',
      },
      {
        label: 'mod & pub',
        title: 'Private mặc định & Visibility linh hoạt',
        description:
          '`mod` khai báo cấu trúc module; `pub` mở công khai ra ngoài crate; `pub(crate)` tương đương `internal` trong C# (chỉ dùng nội bộ crate hiện tại).',
        dotnetAnalog: 'private (mặc định), internal -> pub(crate), public -> pub',
        accent: 'emerald',
      },
      {
        label: 'use & Crate',
        title: 'Import gọn gàng & Re-export',
        description:
          '`use` đưa đường dẫn vào scope (như `using` trong C#). `pub use` cho phép re-export API sạch ở tầng cao nhất để che giấu cấu trúc thư mục bên trong.',
        dotnetAnalog: 'using Namespace.SubNamespace;',
        accent: 'sky',
      },
      {
        label: 'Cargo CLI',
        title: 'Bộ lệnh toàn diện có sẵn',
        description:
          '`cargo check` (kiểm tra cực nhanh không tạo binary), `cargo test`, `cargo clippy` (linter cực thông minh), `cargo fmt` (formatter chuẩn toàn cộng đồng).',
        dotnetAnalog: 'dotnet build / test / format + Roslyn Analyzers tích hợp sẵn',
        accent: 'violet',
      },
    ],
    code: {
      title: 'Khai báo Module tree, Visibility và Re-export chuẩn mực',
      filename: 'src/lib.rs',
      language: 'rust',
      code: `// Gắn các module con vào cây biên dịch (tương ứng thư mục/file trong src/)
pub mod config;
pub mod error;
pub mod features;

// Module chỉ dùng nội bộ trong crate (tương đương internal trong C#)
mod internal_crypto {
    pub(crate) fn mask_token(token: &str) -> String {
        let prefix: String = token.chars().take(6).collect();
        format!("{prefix}***")
    }
}

// Re-export để bên ngoài import gọn: use my_api::AppError;
pub use error::AppError;

pub fn debug_auth_header(raw_token: &str) -> String {
    internal_crypto::mask_token(raw_token)
}`,
    },
    secondaryCode: {
      title: 'Các lệnh Cargo thiết yếu hàng ngày (tương ứng dotnet CLI)',
      filename: 'terminal',
      language: 'bash',
      code: `cargo new order-api            # Tương đương: dotnet new webapi
cargo add axum tokio --features tokio/full  # Tương đương: dotnet add package
cargo check                    # Kiểm tra kiểu & Borrow Checker siêu nhanh
cargo clippy -- -D warnings    # Linter phát hiện anti-pattern (chạy trong CI)
cargo fmt --check              # Kiểm tra định dạng code chuẩn Rust
cargo test                     # Chạy unit test & integration test
cargo build --release          # Biên dịch tối ưu cho production`,
    },
  },
]

export const ADVANCED_TOPICS: AdvancedTopic[] = [
  {
    id: 'a1-traits-generics',
    number: '2.1',
    title: 'Traits, Generics & Static vs Dynamic Dispatch',
    summary:
      'Trait là xương sống của tính đa hình trong Rust — giống `interface` trong C# nhưng linh hoạt hơn nhiều: bạn có thể implement trait cho kiểu có sẵn (như `String` hay `i32`), đặt default method, và chủ động chọn giữa tốc độ tối đa (Static Dispatch) hay linh hoạt lúc runtime (Dynamic Dispatch).',
    dotnetBridge:
      'Trong C#, `interface` gần như luôn dùng Dynamic Dispatch qua vtable (trừ generic constraint trên struct). Rust ép bạn phân biệt rõ: `impl Trait` / `<T: Trait>` sinh mã máy riêng cho từng kiểu (zero-cost), còn `dyn Trait` dùng fat pointer + vtable khi cần chứa nhiều kiểu khác nhau trong cùng một `Vec` hoặc `AppState`.',
    concepts: [
      {
        label: 'Static Dispatch',
        title: 'Generics & Monomorphization (`<T: Repo>`)',
        description:
          'Compiler tạo bản sao hàm chuyên biệt cho từng kiểu cụ thể và có thể inline trực tiếp. Nhanh ngang code viết tay, không tốn bộ nhớ Heap, nhưng tăng kích thước binary nếu lạm dụng.',
        dotnetAnalog: 'Giống Generic struct constraint trong C# nhưng áp dụng cho mọi kiểu',
        accent: 'orange',
      },
      {
        label: 'Dynamic Dispatch',
        title: 'Trait Object (`Box<dyn Trait>`, `Arc<dyn Trait>`)',
        description:
          'Gọi hàm gián tiếp qua vtable tại runtime. Cực hữu ích cho Dependency Injection (inject `Arc<dyn OrderRepository>` vào `AppState`), plugin hoặc danh sách dị kiểu `Vec<Box<dyn Notifier>>`.',
        dotnetAnalog: 'Giống hệt `IOrderRepository` trong ASP.NET Core DI',
        accent: 'violet',
      },
      {
        label: 'Trait Bounds',
        title: 'Ràng buộc đa luồng (`where T: Send + Sync`)',
        description:
          'Mệnh đề `where` giúp khai báo rõ yêu cầu năng lực của kiểu generic (VD: an toàn đa luồng `Send + Sync`, sống độc lập `\'static`, hoặc serialize JSON với `Serialize`).',
        dotnetAnalog: 'where T : class, IOrderRepository',
        accent: 'sky',
      },
    ],
    dispatchTable: [
      {
        criterion: 'Cú pháp',
        staticDispatch: 'fn handle<T: Notifier>(n: &T) hoặc fn handle(n: &impl Notifier)',
        dynamicDispatch: 'fn handle(n: &dyn Notifier) hoặc Arc<dyn Notifier + Send + Sync>',
        dotnetNote: 'C# dùng interface IService mặc định theo cơ chế Dynamic Dispatch',
      },
      {
        criterion: 'Hiệu năng Runtime',
        staticDispatch: 'Tối đa (Compiler có thể inline trực tiếp, 0 indirection)',
        dynamicDispatch: 'Chi phí cực nhỏ (1 bước tra cứu con trỏ vtable, tương đương C# interface)',
        dotnetNote: 'Hot-path tính toán nên dùng Static; tầng Service/DI dùng Dynamic rất hợp lý',
      },
      {
        criterion: 'Tập hợp nhiều kiểu (Heterogeneous)',
        staticDispatch: 'Không được (Vec<T> chỉ chứa 1 kiểu T duy nhất)',
        dynamicDispatch: 'Được (Vec<Box<dyn Notifier>> chứa cả Email và Slack)',
        dotnetNote: 'Tương đương List<INotifier> trong C#',
      },
      {
        criterion: 'Kích thước Binary & Thời gian compile',
        staticDispatch: 'Lớn hơn & compile chậm hơn (Monomorphization)',
        dynamicDispatch: 'Gọn hơn & compile nhanh hơn',
        dotnetNote: 'Dùng `Arc<dyn Trait>` ở ranh giới module giúp giảm thời gian compile đáng kể',
      },
    ],
    code: {
      title: 'Trait, Generic Bounds và so sánh Static vs Dynamic Dispatch',
      filename: 'src/bin/traits_dispatch.rs',
      language: 'rust',
      code: `use std::sync::Arc;

pub trait Notifier: Send + Sync {
    fn channel(&self) -> &'static str;
    fn send(&self, message: &str);

    // Default implementation (giống default interface method trong C# 8+)
    fn send_alert(&self, message: &str) {
        self.send(&format!("[ALERT][{}] {}", self.channel(), message));
    }
}

struct EmailNotifier {
    smtp_host: String,
}

impl Notifier for EmailNotifier {
    fn channel(&self) -> &'static str {
        "EMAIL"
    }
    fn send(&self, message: &str) {
        println!("Gửi qua {}: {}", self.smtp_host, message);
    }
}

struct SlackNotifier {
    webhook_url: String,
}

impl Notifier for SlackNotifier {
    fn channel(&self) -> &'static str {
        "SLACK"
    }
    fn send(&self, message: &str) {
        println!("POST {} -> {}", self.webhook_url, message);
    }
}

// 1. STATIC DISPATCH: Compiler tối ưu & inline riêng cho từng kiểu cụ thể
fn notify_fast<T>(notifier: &T, msg: &str)
where
    T: Notifier + Send + Sync,
{
    notifier.send_alert(msg);
}

// 2. DYNAMIC DISPATCH: Linh hoạt chứa nhiều implementation khác nhau (DI / Strategy)
fn broadcast_all(notifiers: &[Arc<dyn Notifier>], msg: &str) {
    for n in notifiers {
        n.send_alert(msg);
    }
}

fn main() {
    let email = EmailNotifier { smtp_host: "smtp.internal".into() };
    notify_fast(&email, "DB latency > 200ms");

    let channels: Vec<Arc<dyn Notifier>> = vec![
        Arc::new(email),
        Arc::new(SlackNotifier { webhook_url: "https://hooks.slack.com/demo".into() }),
    ];
    broadcast_all(&channels, "Deployment v2.4.0 hoàn tất");
}`,
    },
  },
  {
    id: 'a2-smart-pointers',
    number: '2.2',
    title: 'Smart Pointers & Concurrency (Khóa Dữ Liệu, Không Khóa Code)',
    summary:
      'Khi nhiều thành phần cần chia sẻ dữ liệu hoặc chạy song song trên nhiều CPU cores, Rust cung cấp Smart Pointers (`Box`, `Rc`, `Arc`) và bộ đôi marker traits `Send` + `Sync` để đảm bảo **Fearless Concurrency** — loại bỏ Data Race ngay từ bước biên dịch.',
    dotnetBridge:
      'Trong C#, `lock (_syncRoot) { _cache.Add(...); }` chỉ khóa *đoạn code* — nếu lập trình viên khác quên `lock` ở một method khác và chạm thẳng vào `_cache`, data race sẽ xảy ra âm thầm trên production. Trong Rust, `Mutex<T>` **bọc chặt lấy dữ liệu `T`** — bạn bắt buộc phải `.lock()` mới chạm được vào `T`!',
    concepts: [
      {
        label: 'Box<T>',
        title: 'Con trỏ Heap sở hữu duy nhất',
        description:
          'Đưa dữ liệu lên Heap với đúng 1 owner. Dùng cho kiểu đệ quy (Linked List, AST), trait object `Box<dyn Error>`, hoặc chuyển struct kích thước lớn mà không copy trên Stack.',
        dotnetAnalog: 'Tương đương allocate một object đơn lẻ trên Heap không cần GC',
        accent: 'orange',
      },
      {
        label: 'Rc<T> vs Arc<T>',
        title: 'Reference Counting đơn luồng vs đa luồng',
        description:
          '`Rc<T>` đếm tham chiếu cực nhanh nhưng **không** `Send` (chỉ dùng 1 thread, VD: WASM/UI). `Arc<T>` (Atomic Reference Counted) dùng thao tác atomic an toàn đa luồng — chuẩn mực để chia sẻ `AppState` trong Axum/Tokio.',
        dotnetAnalog: 'Gọi `Arc::clone(&state)` chỉ tăng biến đếm atomic (+1), KHÔNG clone dữ liệu bên trong!',
        accent: 'violet',
      },
      {
        label: 'Send & Sync',
        title: 'Hai lá chắn chống Data Race',
        description:
          '`Send`: an toàn để chuyển quyền sở hữu sang thread khác. `Sync`: an toàn để nhiều thread cùng đọc `&T` đồng thời (`T: Sync` ⇔ `&T: Send`). Compiler tự động suy luận cho mọi struct.',
        dotnetAnalog: 'C# không có kiểm tra thread-safety ở cấp kiểu dữ liệu',
        accent: 'emerald',
      },
      {
        label: 'std::sync::Mutex vs tokio::sync::Mutex',
        title: 'Chọn đúng loại Mutex & RwLock',
        description:
          'Dùng `std::sync::Mutex` / `RwLock` cho thao tác bộ nhớ siêu nhanh (KHÔNG giữ lock qua `.await`). Chỉ dùng `tokio::sync::Mutex` khi bắt buộc phải giữ lock xuyên qua một lệnh `.await` (VD: I/O tuần tự).',
        dotnetAnalog: '`std::sync::Mutex` ~ `lock`/`ReaderWriterLockSlim`; `tokio::sync::Mutex` ~ `SemaphoreSlim(1,1).WaitAsync()`',
        accent: 'sky',
      },
    ],
    code: {
      title: 'Chia sẻ trạng thái đa luồng an toàn với Arc<RwLock<T>> và std::sync::Mutex',
      filename: 'src/bin/concurrency.rs',
      language: 'rust',
      code: `use std::collections::HashMap;
use std::sync::{Arc, RwLock};
use std::thread;

#[derive(Default)]
struct MetricsStore {
    // Khóa bọc chặt dữ liệu bên trong: không thể truy cập HashMap nếu chưa acquire lock!
    counters: RwLock<HashMap<String, u64>>,
}

impl MetricsStore {
    fn increment(&self, key: &str) {
        // Lock tự động được nhả (unlock) ngay khi guard ra khỏi scope (RAII)
        let mut guard = self.counters.write().expect("RwLock bị poisoned");
        *guard.entry(key.to_string()).or_insert(0) += 1;
    }

    fn get(&self, key: &str) -> u64 {
        let guard = self.counters.read().expect("RwLock bị poisoned");
        guard.get(key).copied().unwrap_or(0)
    }
}

fn main() {
    let store = Arc::new(MetricsStore::default());
    let mut handles = Vec::new();

    for _ in 0..4 {
        let store_ref = Arc::clone(&store); // Chỉ tăng ref-count atomic, cực rẻ
        handles.push(thread::spawn(move || {
            for _ in 0..250 {
                store_ref.increment("orders.created");
            }
        }));
    }

    for h in handles {
        h.join().expect("Worker thread panicked");
    }

    println!("Tổng orders.created = {}", store.get("orders.created")); // Luôn chính xác 1000
}`,
    },
    callout: {
      type: 'warning',
      title: 'Bẫy phổ biến của dev C# khi dùng `std::sync::Mutex` trong hàm `async`',
      content:
        'Tuyệt đối không giữ `MutexGuard` của `std::sync::Mutex` vượt qua dấu `.await` (có thể gây deadlock trên worker thread của Tokio — may mắn là compiler thường chặn ngay vì `MutexGuard` không phải `Send`). Hãy bao đóng vùng khóa bằng `{ let mut g = lock.lock()...; }` để nhả khóa trước khi `.await`.',
    },
  },
  {
    id: 'a3-async-runtime',
    number: '2.3',
    title: 'Async/Await, Cơ chế Future & Runtime (Tokio vs WASM)',
    summary:
      'Khác với C# tích hợp sẵn ThreadPool runtime trong .NET CLR, ngôn ngữ Rust chỉ chuẩn hóa trait `Future` và cú pháp `async/await` — còn việc thực thi (executor) do thư viện ngoài đảm nhiệm (như `Tokio` trên server hoặc `wasm-bindgen-futures` trên Cloudflare Workers).',
    dotnetBridge:
      'Khác biệt chí mạng: Trong C#, gọi `var task = FetchAsync();` là **hot/eager** (chạy ngay lập tức kể cả khi chưa `await`). Trong Rust, gọi `let fut = fetch();` là **cold/lazy** — nó chỉ tạo ra một state machine không hề chạy một dòng code nào cho đến khi bạn `.await` hoặc `tokio::spawn(fut)`.',
    concepts: [
      {
        label: 'Lazy Future',
        title: 'Zero-allocation State Machine',
        description:
          'Mỗi hàm `async fn` được compiler biến thành một `enum` state machine. Không chạy cho tới khi được poll. Hủy tác vụ (cancellation) cực đơn giản: chỉ cần `drop(future)`!',
        dotnetAnalog: 'Khác `Task<T>` (eager, cần `CancellationToken`); hủy Future trong Rust là tự động khi drop (VD: trong `tokio::select!`).',
        accent: 'orange',
      },
      {
        label: 'Tokio vs WASM',
        title: 'Chọn đúng Runtime cho hạ tầng',
        description:
          '**Server / Docker:** Dùng `Tokio` multi-threaded work-stealing runtime cho hiệu năng cực đại với hàng trăm nghìn kết nối đồng thời. **Cloudflare Workers (WASM):** Chạy single-threaded event loop trên V8 Isolate (`workers-rs`), không dùng `tokio::spawn` đa luồng.',
        dotnetAnalog: 'Tokio ~ Kestrel + .NET ThreadPool; WASM Worker ~ Edge Event Loop đơn luồng',
        accent: 'violet',
      },
      {
        label: 'spawn_blocking',
        title: 'Tránh chặn (block) Worker Thread',
        description:
          'Tokio chỉ tạo số lượng nhỏ OS worker threads (thường bằng số CPU cores). Nếu bạn chạy thuật toán CPU nặng (Argon2 password hashing, nén PDF, thư viện sync) trực tiếp trong `async fn`, toàn bộ API sẽ bị đứng hình. Hãy đẩy sang `tokio::task::spawn_blocking`.',
        dotnetAnalog: 'Giống việc tránh `.Result` / `.Wait()` trên ASP.NET Core thread pool và tách việc CPU nặng sang dedicated pool.',
        accent: 'rose',
      },
    ],
    code: {
      title: 'Chạy song song với tokio::try_join! và tách tác vụ CPU nặng bằng spawn_blocking',
      filename: 'src/bin/async_tokio.rs',
      language: 'rust',
      code: `use std::time::Duration;
use tokio::task;
use tokio::time::sleep;

async fn fetch_customer_credit(customer_id: u64) -> Result<u64, String> {
    sleep(Duration::from_millis(80)).await; // Giả lập I/O gọi DB / microservice
    Ok(customer_id * 1_000_000)
}

async fn fetch_inventory_qty(sku: &str) -> Result<u32, String> {
    sleep(Duration::from_millis(60)).await;
    if sku.is_empty() {
        return Err("SKU không hợp lệ".into());
    }
    Ok(42)
}

// Tác vụ CPU-bound nặng: hash mật khẩu hoặc ký số mật mã
fn heavy_password_hash(password: String) -> String {
    let mut acc: u64 = 1469598103934665603;
    for _ in 0..500_000 {
        for b in password.as_bytes() {
            acc = acc.wrapping_mul(1099511628211) ^ u64::from(*b);
        }
    }
    format!("{acc:016x}")
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    // 1. Chạy 2 I/O futures ĐỒNG THỜI (tương đương Task.WhenAll trong C#)
    // Nếu 1 future trả Err, future kia tự động bị hủy (cancel) ngay lập tức!
    let (credit, stock) = tokio::try_join!(
        fetch_customer_credit(7),
        fetch_inventory_qty("RUST-BOOK-2026"),
    )?;
    println!("Hạn mức: {credit} VND | Tồn kho: {stock}");

    // 2. Đẩy tác vụ CPU-heavy ra blocking thread pool để không làm nghẽn async worker
    let hash = task::spawn_blocking(|| heavy_password_hash("P@ssw0rd!".into())).await?;
    println!("Password digest: {hash}");

    Ok(())
}`,
    },
  },
  {
    id: 'a4-iterators-closures',
    number: '2.4',
    title: 'Iterators, Closures & Zero-cost Abstractions',
    summary:
      'Lập trình viên C# yêu thích LINQ sẽ cảm thấy như ở nhà với Rust Iterators (`.iter().filter().map().collect()`). Điểm kỳ diệu là chuỗi Iterator trong Rust tuân theo triết lý **Zero-cost Abstraction**: viết theo phong cách functional siêu gọn nhưng compiler biên dịch ra mã máy nhanh ngang vòng lặp `for` tối ưu bằng tay, không cấp phát mảng trung gian.',
    dotnetBridge:
      'LINQ trong C# dùng `IEnumerable<T>` (interface boxing + virtual call mỗi phần tử nếu không có tối ưu đặc biệt). Rust Iterator là các struct generic lồng nhau được **monomorphize & inline hoàn toàn**, không tạo rác trên Heap.',
    concepts: [
      {
        label: 'Lazy Iterator Chain',
        title: '`.iter()`, `.into_iter()`, `.iter_mut()`',
        description:
          '`.iter()` mượn `&T` (giữ nguyên collection gốc); `.iter_mut()` mượn `&mut T` để sửa tại chỗ; `.into_iter()` chiếm quyền sở hữu `T` (move). Chuỗi `.filter().map()` chỉ chạy khi gặp consumer như `.collect()`, `.sum()`, `.fold()`.',
        dotnetAnalog: 'LINQ `.Where().Select().ToList()` nhưng 0 heap allocation cho enumerator',
        accent: 'orange',
      },
      {
        label: 'Fn / FnMut / FnOnce',
        title: 'Ba cấp độ Closure theo quyền mượn biến',
        description:
          '`Fn`: chỉ đọc biến bắt từ môi trường (`&self`, gọi nhiều lần). `FnMut`: sửa biến bắt được (`&mut self`). `FnOnce`: chiếm hẳn (move) biến và tiêu thụ nó (chỉ gọi được tối đa 1 lần).',
        dotnetAnalog: 'C# chỉ có `Func<>`/`Action<>` và âm thầm tạo display class trên Heap khi capture biến',
        accent: 'violet',
      },
    ],
    code: {
      title: 'Pipeline Iterator Zero-cost & phân biệt Fn, FnMut, FnOnce',
      filename: 'src/bin/iterators_closures.rs',
      language: 'rust',
      code: `struct OrderLine {
    sku: String,
    qty: u32,
    unit_price: u64,
    cancelled: bool,
}

// Nhận closure chỉ đọc (Fn) — gọi lặp đi lặp lại không thay đổi trạng thái
fn apply_tax<F>(lines: &[OrderLine], tax_fn: F) -> Vec<(String, u64)>
where
    F: Fn(u64) -> u64,
{
    lines
        .iter()
        .filter(|line| !line.cancelled && line.qty > 0)
        .map(|line| {
            let subtotal = u64::from(line.qty) * line.unit_price;
            (line.sku.clone(), tax_fn(subtotal))
        })
        .collect()
}

// Nhận closure tiêu thụ tài nguyên đúng 1 lần (FnOnce)
fn run_once_with_audit<F: FnOnce() -> String>(job: F) {
    let report = job();
    println!("[AUDIT] {report}");
}

fn main() {
    let lines = vec![
        OrderLine { sku: "API-PRO".into(), qty: 2, unit_price: 250_000, cancelled: false },
        OrderLine { sku: "ADDON-X".into(), qty: 1, unit_price: 90_000, cancelled: true },
        OrderLine { sku: "SUPPORT".into(), qty: 1, unit_price: 500_000, cancelled: false },
    ];

    let vat_rate = 10_u64;
    // Fn: chỉ mượn bất biến vat_rate
    let billed = apply_tax(&lines, |amount| amount + amount * vat_rate / 100);

    // FnMut: thay đổi biến đếm cục bộ
    let mut grand_total = 0_u64;
    let mut accumulate = |val: u64| grand_total += val;
    for (_, total) in &billed {
        accumulate(*total);
    }

    // FnOnce: move ownership của chuỗi summary vào closure
    let summary = format!("Đã xuất {} dòng hóa đơn, tổng {} VND", billed.len(), grand_total);
    run_once_with_audit(move || summary);
}`,
    },
  },
  {
    id: 'a5-prod-errors',
    number: '2.5',
    title: 'Error Handling chuẩn Production: `thiserror` + `anyhow`',
    summary:
      'Trong hệ thống thực tế, bạn không nên viết `impl std::fmt::Display` thủ công cho hàng chục kiểu lỗi. Cộng đồng Rust chuẩn hóa mô hình 2 tầng: **`thiserror`** cho lỗi có cấu trúc ở tầng Domain/Library/API, và **`anyhow`** cho tầng Application startup/CLI/script.',
    dotnetBridge:
      '`thiserror` tương đương bộ Custom Domain Exceptions (`OrderNotFoundException`, `ValidationException`) được gõ chặt kiểu để API map ra HTTP 404/400. `anyhow` tương đương tầng `Program.cs` bắt mọi lỗi khởi động kèm ngữ cảnh (`.context("Không đọc được config")`) để log chi tiết rồi thoát chương trình.',
    concepts: [
      {
        label: 'thiserror',
        title: 'Tầng Domain, Repository & Web API',
        description:
          'Sinh tự động `Display`, `Error`, và `From<E>` qua attribute `#[error(...)]` và `#[from]`. Cho phép caller `match` chính xác từng loại lỗi để trả HTTP status code phù hợp.',
        dotnetAnalog: 'Custom strongly-typed domain exceptions / Result errors',
        accent: 'orange',
      },
      {
        label: 'anyhow',
        title: 'Tầng Application Startup, Worker & CLI',
        description:
          'Cung cấp `anyhow::Result<T>` gom mọi kiểu lỗi về một mối, hỗ trợ gắn chuỗi ngữ cảnh `.context("...")` cực dễ đọc khi điều tra sự cố (stack of error causes).',
        dotnetAnalog: 'Global startup exception wrapper với InnerException chain',
        accent: 'emerald',
      },
    ],
    code: {
      title: 'Phân tách chuẩn Production giữa `thiserror` (Domain) và `anyhow` (Bootstrap)',
      filename: 'src/bin/prod_errors.rs',
      language: 'rust',
      code: `use anyhow::{Context, Result as AnyResult};
use thiserror::Error;

// 1. TẦNG DOMAIN / SERVICE: Dùng thiserror định nghĩa lỗi tường minh
#[derive(Debug, Error)]
pub enum OrderDomainError {
    #[error("Không tìm thấy đơn hàng với mã '{0}'")]
    NotFound(String),

    #[error("Số lượng đặt ({requested}) vượt quá tồn kho ({available})")]
    InsufficientStock { requested: u32, available: u32 },

    #[error("Lỗi tầng dữ liệu")]
    Storage(#[from] std::io::Error), // Tự động sinh impl From<std::io::Error>
}

pub fn reserve_stock(order_id: &str, requested: u32, available: u32) -> Result<(), OrderDomainError> {
    if order_id.is_empty() {
        return Err(OrderDomainError::NotFound(order_id.to_string()));
    }
    if requested > available {
        return Err(OrderDomainError::InsufficientStock { requested, available });
    }
    Ok(())
}

// 2. TẦNG ỨNG DỤNG / STARTUP: Dùng anyhow + .context() để giữ nguyên nhân gốc
fn bootstrap_service() -> AnyResult<()> {
    let raw_port = std::env::var("APP_PORT").unwrap_or_else(|_| "8080".to_string());
    let _port: u16 = raw_port
        .parse()
        .with_context(|| format!("Biến môi trường APP_PORT='{raw_port}' không phải cổng hợp lệ"))?;

    reserve_stock("ORD-99", 5, 2)
        .context("Khởi chạy job đồng bộ tồn kho thất bại")?;

    Ok(())
}

fn main() {
    if let Err(err) = bootstrap_service() {
        // {:?} của anyhow in đầy đủ chuỗi nguyên nhân (Error -> Caused by)
        eprintln!("Startup failed:\\n{err:?}");
    }
}`,
    },
  },
]

export const COMPARISON_CATEGORIES: ComparisonCategory[] = [
  'Tất cả',
  'Bộ nhớ',
  'OOP & Kiểu dữ liệu',
  'Async & Đa luồng',
  'Web API & DI',
  'Build & Deploy',
]

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'cmp-memory',
    aspect: '1. Quản lý bộ nhớ',
    category: 'Bộ nhớ',
    csharp: 'Garbage Collector (GC Gen 0/1/2/LOH) thu dọn tự động lúc runtime; `IDisposable` + `using` cho tài nguyên unmanaged.',
    rust: 'Ownership & Borrow Checker (RAII). Không có GC; bộ nhớ giải phóng tức thì qua `Drop` khi owner rời scope.',
    mindsetNote:
      'Ngừng tư duy "cứ `new` thoải mái rồi để GC lo". Hãy thiết kế ai là chủ sở hữu dữ liệu (owner) và ai chỉ mượn tạm (`&T`/`&mut T`). Đổi lại: latency ổn định tuyệt đối (zero GC pause) và RAM tiêu thụ giảm 5–10 lần.',
    miniExample: 'C#: using var s = new MemoryStream();  →  Rust: { let buf = Vec::new(); } // tự drop',
  },
  {
    id: 'cmp-paradigm',
    aspect: '2. Mô hình lập trình',
    category: 'OOP & Kiểu dữ liệu',
    csharp: 'OOP cổ điển (`class`, kế thừa đơn, `virtual`/`override`, `protected`) kết hợp dần với `record` và pattern matching.',
    rust: 'Composition + Functional (`struct` chứa dữ liệu, `impl` chứa hành vi, `enum` đại số, `trait` chia sẻ hợp đồng). Không kế thừa struct.',
    mindsetNote:
      'Bỏ thói quen dựng cây kế thừa `BaseEntity -> AuditableEntity -> Order`. Trong Rust, hãy nhúng struct (`audit: AuditMeta`) và chia sẻ hành vi chung qua `trait`.',
    miniExample: 'Favor Composition over Inheritance không còn là lời khuyên — mà là luật bắt buộc.',
  },
  {
    id: 'cmp-null',
    aspect: '3. Giá trị rỗng',
    category: 'OOP & Kiểu dữ liệu',
    csharp: '`null` tồn tại cho mọi reference type; `Nullable<T>` / NRT (`string?`) hỗ trợ cảnh báo nhưng vẫn có thể ném `NullReferenceException`.',
    rust: 'Hoàn toàn không có `null`. Dùng `Option<T>` (`Some(v)` | `None`) bắt buộc kiểm tra ở compile-time.',
    mindsetNote:
      'Nếu một field có thể vắng mặt, khai báo `Option<String>`. Dùng `.map()`, `if let Some(x)`, hoặc `let Some(x) = ... else { return ... }` thay vì `if (x != null)`.',
    miniExample: 'C#: user?.Email ?? "N/A"  →  Rust: user.and_then(|u| u.email).unwrap_or("N/A")',
  },
  {
    id: 'cmp-error',
    aspect: '4. Xử lý lỗi',
    category: 'OOP & Kiểu dữ liệu',
    csharp: '`try / catch / throw Exception` — lỗi nhảy xuyên call stack, ẩn khỏi chữ ký hàm và tốn chi phí unwind.',
    rust: '`Result<T, E>` + toán tử `?` (Errors as Values). `panic!` chỉ dùng cho lỗi bất khả kháng/bug lập trình.',
    mindsetNote:
      'Mọi lỗi nghiệp vụ hoặc I/O đều là dữ liệu trả về bình thường. Kết hợp `thiserror` ở tầng domain và `?` để code luồng chính thẳng tắp, dễ đọc như đọc truyện.',
    miniExample: 'C#: throw new NotFoundException();  →  Rust: return Err(AppError::NotFound);',
  },
  {
    id: 'cmp-polymorphism',
    aspect: '5. Đa hình & Hợp đồng',
    category: 'OOP & Kiểu dữ liệu',
    csharp: '`interface` và `abstract class` (có thể chứa field/state). Đa hình mặc định qua Dynamic Dispatch.',
    rust: '`trait` (chỉ định nghĩa hành vi + default method, không chứa field). Hỗ trợ cả Static (`<T: Trait>`) lẫn Dynamic (`dyn Trait`).',
    mindsetNote:
      'Trait còn cho phép mở rộng hành vi cho kiểu bạn không sở hữu (tương tự Extension Method của C# nhưng có thể dùng trong Generics & DI).',
    miniExample: 'C#: class Repo : IRepo  →  Rust: impl OrderRepo for PgOrderRepo { ... }',
  },
  {
    id: 'cmp-collections',
    aspect: '6. Xử lý Collection',
    category: 'OOP & Kiểu dữ liệu',
    csharp: 'LINQ (`.Where().Select().GroupBy().ToList()`) rất trực quan nhưng tạo iterator object trên Heap nếu không tối ưu.',
    rust: 'Iterators (`.iter().filter().map().collect()`) — Zero-cost abstraction, compiler tối ưu ngang vòng lặp thuần.',
    mindsetNote:
      'Ánh xạ 1-1 cực dễ nhớ: `Where` → `filter`, `Select` → `map`, `SelectMany` → `flat_map`, `Any` → `any`, `All` → `all`, `FirstOrDefault` → `next()`, `ToList` → `collect::<Vec<_>>()`.',
    miniExample: 'items.iter().filter(|x| x.active).map(|x| x.price).sum::<u64>()',
  },
  {
    id: 'cmp-async',
    aspect: '7. Lập trình bất đồng bộ',
    category: 'Async & Đa luồng',
    csharp: '`Task` / `ValueTask` + `async-await` chạy **eager** (gọi hàm là bắt đầu chạy ngay trên ThreadPool của CLR).',
    rust: '`Future` + `Tokio` (hoặc WASM executor) chạy **lazy** (phải `.await` hoặc `spawn` mới thực thi; `drop` là tự cancel).',
    mindsetNote:
      'Đừng quên `.await` một `Future` (compiler sẽ cảnh báo `unused implementer of Future`). Thay `Task.WhenAll` bằng `tokio::join!` hoặc `tokio::try_join!`.',
    miniExample: 'C#: await Task.WhenAll(t1, t2);  →  Rust: let (r1, r2) = tokio::try_join!(f1, f2)?;',
  },
  {
    id: 'cmp-concurrency',
    aspect: '8. Đa luồng & Khóa',
    category: 'Async & Đa luồng',
    csharp: '`lock (_obj) { ... }` khóa *đoạn code*; lập trình viên tự chịu trách nhiệm nhớ khóa ở mọi nơi truy cập dữ liệu chung.',
    rust: '`Mutex<T>` / `RwLock<T>` khóa *bọc trực tiếp lấy dữ liệu `T`*; kiểm tra `Send` + `Sync` tại compile-time.',
    mindsetNote:
      'Nếu code Rust biên dịch thành công, bạn được đảm bảo 100% không có Data Race. Kết hợp `Arc<RwLock<T>>` hoặc ưu tiên truyền tin qua channel (`tokio::sync::mpsc`).',
    miniExample: 'C#: lock (_gate) { _count++; }  →  Rust: *state.count.lock().unwrap() += 1;',
  },
  {
    id: 'cmp-web-framework',
    aspect: '9. Web Framework',
    category: 'Web API & DI',
    csharp: 'ASP.NET Core (Controllers / Minimal APIs), Middleware pipeline (`app.Use(...)`), Filters & Model Binding.',
    rust: '**Axum** (xây trên `hyper` + `tower` middleware) cho Server/Container, hoặc **`workers-rs`** chạy trực tiếp trên Cloudflare Edge.',
    mindsetNote:
      'Axum cảm giác rất giống ASP.NET Core Minimal APIs nhưng type-safe tuyệt đối: mọi tham số handler (JSON, Path, Query, AuthUser, State) đều là **Extractor** — sai kiểu là lỗi ngay lúc biên dịch!',
    miniExample: 'Router::new().route("/orders/{id}", get(get_order)).layer(TraceLayer::new_for_http())',
  },
  {
    id: 'cmp-di',
    aspect: '10. Dependency Injection',
    category: 'Web API & DI',
    csharp: 'Built-in DI Container (`IServiceCollection`, `AddScoped`/`AddSingleton`) phân giải bằng Reflection lúc runtime.',
    rust: 'Explicit Wiring (Composition Root tường minh) trong `main.rs`, truyền xuống handler qua `State<AppState>` chứa `Arc<dyn Trait>`.',
    mindsetNote:
      'Không còn lỗi runtime "Unable to resolve service for type IOrderService"! Thiếu dependency nào là `AppState::new(...)` không thể biên dịch. Đơn giản, minh bạch, 0 magic reflection.',
    miniExample: 'struct AppState { db: PgPool, repo: Arc<dyn OrderRepo>, jwt_secret: Arc<str> }',
  },
  {
    id: 'cmp-orm-db',
    aspect: '11. ORM / Database',
    category: 'Web API & DI',
    csharp: 'Entity Framework Core (Change Tracker, LINQ-to-SQL) hoặc Dapper (micro-ORM viết SQL thuần).',
    rust: '**SQLx** (async SQL kiểm tra cú pháp & kiểu cột tại *compile-time*!), **SeaORM** (ORM đầy đủ), hoặc **Cloudflare D1** trên Edge.',
    mindsetNote:
      'Nếu bạn thích hiệu năng của Dapper nhưng muốn sự an toàn của EF Core, SQLx là chân ái: viết SQL chuẩn PostgreSQL/SQLite, compiler kiểm tra sai tên cột hoặc sai kiểu `NULL` ngay khi `cargo build`!',
    miniExample: 'sqlx::query_as!(OrderRow, "SELECT id, total FROM orders WHERE id = $1", id)',
  },
  {
    id: 'cmp-deploy',
    aspect: '12. Build & Deploy',
    category: 'Build & Deploy',
    csharp: 'Cần .NET Runtime image (~110–220MB) hoặc Native AOT (hạn chế reflection). Cold start trung bình.',
    rust: 'Single Native Binary (~5–15MB, Docker `bookworm-slim` / `distroless` ~25MB, RAM ~10MB) hoặc **WASM** (0ms cold start trên Cloudflare Workers).',
    mindsetNote:
      'Chi phí cloud/container giảm rõ rệt nhờ footprint siêu nhỏ. Đánh đổi duy nhất là thời gian compile ban đầu lâu hơn C# — giải quyết triệt để trong CI/CD bằng `cargo-chef` caching.',
    miniExample: 'Docker runtime image ~25MB non-root | Cloudflare Workers WASM < 1MB gzip',
  },
]

export const SIDE_BY_SIDE_EXAMPLES: SideBySideExample[] = [
  {
    id: 'c2-example-order-status',
    badge: 'VÍ DỤ SO SÁNH 1',
    title: 'Mô hình hóa trạng thái đơn hàng (`OrderStatus`)',
    subtitle:
      'So sánh cách C# dùng Class + Enum + Nullable properties (dễ lọt trạng thái bất hợp lệ) với cách Rust dùng Algebraic Enum (biến lỗi logic thành lỗi biên dịch).',
    takeaways: [
      'C#: Có thể vô tình tạo `Status = Shipped` nhưng `TrackingNumber = null`, hoặc `Status = Cancelled` nhưng vẫn còn `ShippedAt` — buộc phải viết nhiều unit test & guard check phòng thủ.',
      'Rust: Trạng thái `Shipped` BẮT BUỘC đi kèm `tracking_number` và `shipped_at`. Không tồn tại cách nào để khởi tạo dữ liệu sai hợp lệ.',
      'Khi thêm trạng thái mới (VD: `Refunded`), compiler Rust tự chỉ ra từng câu lệnh `match` trên toàn dự án cần cập nhật.',
    ],
    csharp: {
      label: 'C# / .NET 9 (Class + Nullable Fields)',
      filename: 'Order.cs',
      code: `public enum OrderStatus
{
    Pending,
    Paid,
    Shipped,
    Cancelled
}

public class Order
{
    public Guid Id { get; init; }
    public OrderStatus Status { get; private set; } = OrderStatus.Pending;

    // Bắt buộc để nullable vì chỉ hợp lệ ở một số trạng thái nhất định
    public string? PaymentTxId { get; private set; }
    public string? TrackingNumber { get; private set; }
    public DateTimeOffset? ShippedAt { get; private set; }
    public string? CancelReason { get; private set; }

    public string GetSummary() => Status switch
    {
        OrderStatus.Pending => "Đang chờ thanh toán",
        OrderStatus.Paid => $"Đã thanh toán (TX: {PaymentTxId ?? "UNKNOWN"})",
        // Phải tự phòng thủ null dù theo nghiệp vụ Shipped luôn có TrackingNumber!
        OrderStatus.Shipped => TrackingNumber is not null
            ? $"Đang giao — Mã vận đơn: {TrackingNumber}"
            : throw new InvalidOperationException("Dữ liệu lỗi: thiếu TrackingNumber!"),
        OrderStatus.Cancelled => $"Đã hủy: {CancelReason ?? "Không rõ lý do"}",
        _ => throw new ArgumentOutOfRangeException()
    };
}`,
    },
    rust: {
      label: 'Rust (Algebraic Enum + Exhaustive Match)',
      filename: 'order.rs',
      code: `use chrono::{DateTime, Utc};
use uuid::Uuid;

// Mỗi biến thể chỉ chứa đúng dữ liệu hợp lệ của riêng nó — KHÔNG cần Option thừa!
#[derive(Debug, Clone)]
pub enum OrderStatus {
    Pending,
    Paid {
        payment_tx_id: String,
    },
    Shipped {
        payment_tx_id: String,
        tracking_number: String,
        shipped_at: DateTime<Utc>,
    },
    Cancelled {
        reason: String,
    },
}

pub struct Order {
    pub id: Uuid,
    pub status: OrderStatus,
}

impl Order {
    // Compiler kiểm tra vét cạn 100% nhánh — không bao giờ cần default throw!
    pub fn summary(&self) -> String {
        match &self.status {
            OrderStatus::Pending => "Đang chờ thanh toán".to_string(),
            OrderStatus::Paid { payment_tx_id } => {
                format!("Đã thanh toán (TX: {payment_tx_id})")
            }
            OrderStatus::Shipped { tracking_number, shipped_at, .. } => {
                format!("Đang giao ({tracking_number}) từ {}", shipped_at.format("%d/%m/%Y"))
            }
            OrderStatus::Cancelled { reason } => {
                format!("Đã hủy: {reason}")
            }
        }
    }
}`,
    },
  },
  {
    id: 'c3-example-api-endpoint',
    badge: 'VÍ DỤ SO SÁNH 2',
    title: 'API Endpoint có Auth + Validation + Error Handling',
    subtitle:
      'So sánh một Endpoint POST tạo đơn hàng hoàn chỉnh giữa ASP.NET Core Minimal API và Axum trong Rust — cả hai đều có JWT Auth, kiểm tra dữ liệu đầu vào và trả lỗi chuẩn hóa.',
    takeaways: [
      'ASP.NET Core dựa vào Attributes (`[Authorize]`), DI Container runtime và Global Exception Handler Middleware.',
      'Axum biến Authentication thành một **Extractor (`AuthUser`)**: chỉ cần khai báo `user: AuthUser` trong tham số handler, Axum tự từ chối request bằng `401 Unauthorized` trước khi chạy thân hàm.',
      'Toán tử `?` trong Axum handler tự động chuyển mọi lỗi (`ValidationErrors`, `sqlx::Error`, `AppError`) thành HTTP JSON response thông qua trait `IntoResponse`.',
    ],
    csharp: {
      label: 'C# / ASP.NET Core Minimal API',
      filename: 'OrdersEndpoints.cs',
      code: `app.MapPost("/api/v1/orders", [Authorize] async (
    CreateOrderRequest req,
    ClaimsPrincipal user,
    IValidator<CreateOrderRequest> validator,
    IOrderRepository repo,
    CancellationToken ct) =>
{
    // 1. Validate DTO
    var validation = await validator.ValidateAsync(req, ct);
    if (!validation.IsValid)
        return Results.ValidationProblem(validation.ToDictionary());

    // 2. Lấy UserId từ Claims (phải tự parse & xử lý null)
    var userIdRaw = user.FindFirstValue(ClaimTypes.NameIdentifier);
    if (!Guid.TryParse(userIdRaw, out var userId))
        return Results.Unauthorized();

    // 3. Lưu DB (lỗi DB sẽ throw Exception -> Global Middleware bắt)
    try
    {
        var order = await repo.CreateAsync(userId, req, ct);
        return Results.Created($"/api/v1/orders/{order.Id}", order);
    }
    catch (DuplicateSkuException ex)
    {
        return Results.Conflict(new { error = ex.Message });
    }
});`,
    },
    rust: {
      label: 'Rust / Axum 0.8 Handler',
      filename: 'orders_handler.rs',
      code: `pub async fn create_order(
    State(state): State<AppState>,   // Explicit DI (compile-time checked)
    user: AuthUser,                  // Custom Extractor: tự verify JWT -> 401 nếu lỗi
    Json(payload): Json<CreateOrderRequest>,
) -> Result<(StatusCode, Json<OrderResponse>), AppError> {
    // 1. Validate DTO -> tự chuyển ValidationErrors thành 400 qua toán tử ?
    payload.validate()?;

    // 2. user.user_id đã chắc chắn là Uuid hợp lệ, không cần parse hay check null!
    let order = state
        .order_repo
        .create(user.user_id, payload)
        .await?; // Lỗi Duplicate -> 409, lỗi DB -> 500 tự động qua IntoResponse

    // 3. Trả về HTTP 201 Created + JSON body
    Ok((StatusCode::CREATED, Json(order)))
}`,
    },
  },
]

export const PROJECT_TREE: ProjectTreeNode[] = [
  {
    path: 'order-api/',
    name: 'order-api/',
    type: 'folder',
    indent: 0,
    description: 'Thư mục gốc dự án Rust Single-Crate tổ chức theo Vertical Slice / Feature — gọn gàng, dễ mở rộng thành Workspace khi dự án lớn.',
    dotnetEquivalent: 'Thư mục gốc Solution / Project ASP.NET Core',
  },
  {
    path: 'order-api/Cargo.toml',
    name: 'Cargo.toml',
    type: 'file',
    indent: 1,
    description: 'Khai báo crates (axum, tokio, sqlx, validator, tracing...), features và cấu hình `[profile.release]` tối ưu kích thước & tốc độ.',
    dotnetEquivalent: 'OrderApi.csproj',
    highlight: true,
  },
  {
    path: 'order-api/migrations/',
    name: 'migrations/',
    type: 'folder',
    indent: 1,
    description: 'Chứa các file SQL migration có timestamp (VD: `20260101_create_orders.sql`) chạy tự động bởi `sqlx::migrate!()`.',
    dotnetEquivalent: 'Migrations/ của EF Core (hoặc DbUp SQL scripts)',
  },
  {
    path: 'order-api/.sqlx/',
    name: '.sqlx/',
    type: 'folder',
    indent: 1,
    description: 'Metadata cache sinh bởi `cargo sqlx prepare` giúp Docker build chế độ Offline mà không cần kết nối Database thật.',
    dotnetEquivalent: 'Không có tương đương trực tiếp (đặc sản compile-time SQL check của SQLx)',
  },
  {
    path: 'order-api/src/',
    name: 'src/',
    type: 'folder',
    indent: 1,
    description: 'Toàn bộ mã nguồn Rust của dịch vụ API.',
    dotnetEquivalent: 'src/OrderApi/',
  },
  {
    path: 'order-api/src/main.rs',
    name: 'main.rs',
    type: 'file',
    indent: 2,
    description: 'Entrypoint mỏng: khởi tạo Structured JSON Logging (`tracing`), load Config, nối DB Pool, chạy Router và xử lý Graceful Shutdown (`SIGTERM`).',
    dotnetEquivalent: 'Program.cs',
    highlight: true,
  },
  {
    path: 'order-api/src/lib.rs',
    name: 'lib.rs',
    type: 'file',
    indent: 2,
    description: 'Export module & hàm `build_router(state)` giúp integration tests gọi trực tiếp vào app mà không cần mở cổng mạng TCP.',
    dotnetEquivalent: 'Startup.cs / WebApplicationFactory entrypoint',
  },
  {
    path: 'order-api/src/config.rs',
    name: 'config.rs',
    type: 'file',
    indent: 2,
    description: 'Đọc và validate toàn bộ biến môi trường (`DATABASE_URL`, `JWT_SECRET`, `PORT`) theo nguyên tắc Fail-Fast lúc khởi động.',
    dotnetEquivalent: 'IOptions<AppSettings> + ValidateOnStart()',
  },
  {
    path: 'order-api/src/state.rs',
    name: 'state.rs',
    type: 'file',
    indent: 2,
    description: 'Định nghĩa `AppState` (clone siêu rẻ nhờ `Arc`) chứa `PgPool`, `jwt_secret` và các service/repository.',
    dotnetEquivalent: 'IServiceCollection / DI Container registrations',
  },
  {
    path: 'order-api/src/error.rs',
    name: 'error.rs',
    type: 'file',
    indent: 2,
    description: 'Centralized Error Handling: enum `AppError` dùng `thiserror` + `impl IntoResponse` chuẩn hóa JSON lỗi và ẩn chi tiết DB nhạy cảm.',
    dotnetEquivalent: 'IExceptionHandler / ProblemDetails Middleware',
    highlight: true,
  },
  {
    path: 'order-api/src/middleware/',
    name: 'middleware/',
    type: 'folder',
    indent: 2,
    description: 'Chứa các Axum Extractors & Tower Layers dùng chung (Auth JWT, Request ID, Rate Limit).',
    dotnetEquivalent: 'Middleware/ & Filters/',
  },
  {
    path: 'order-api/src/middleware/auth.rs',
    name: 'auth.rs',
    type: 'file',
    indent: 3,
    description: 'Custom Extractor `AuthUser` implement `FromRequestParts<AppState>` để giải mã và kiểm chứng Bearer JWT Token.',
    dotnetEquivalent: 'JwtBearer AuthenticationHandler + [Authorize]',
    highlight: true,
  },
  {
    path: 'order-api/src/features/',
    name: 'features/',
    type: 'folder',
    indent: 2,
    description: 'Chia theo nghiệp vụ (Vertical Slice) — mỗi tính năng gom trọn DTO, Handler, và Repository để tránh nhảy qua lại nhiều thư mục.',
    dotnetEquivalent: 'Features/ (Vertical Slice Architecture)',
  },
  {
    path: 'order-api/src/features/orders/',
    name: 'orders/',
    type: 'folder',
    indent: 3,
    description: 'Feature quản lý đơn hàng (`mod.rs`, `model.rs`, `handler.rs`, `repo.rs`).',
    dotnetEquivalent: 'Features/Orders/',
  },
  {
    path: 'order-api/src/features/orders/handler.rs',
    name: 'handler.rs',
    type: 'file',
    indent: 4,
    description: 'Các CRUD HTTP handlers (`create_order`, `get_order`, `list_orders`) kết hợp `AuthUser`, `validator` và `SQLx`.',
    dotnetEquivalent: 'OrdersController.cs / OrdersEndpoints.cs',
    highlight: true,
  },
  {
    path: 'order-api/Dockerfile',
    name: 'Dockerfile',
    type: 'file',
    indent: 1,
    description: 'Multi-stage build sử dụng `cargo-chef` cache dependencies + SQLx offline + `debian:bookworm-slim` non-root.',
    dotnetEquivalent: 'Dockerfile (sdk -> aspnet runtime)',
    highlight: true,
  },
]

export const PROJECT_CODE_STEPS: ProjectCodeStep[] = [
  {
    id: 'step-cargo-toml',
    stepNumber: 'BƯỚC 1',
    title: 'Cấu hình Cargo.toml & Release Profile chuẩn Production',
    filename: 'Cargo.toml',
    language: 'toml',
    summary:
      'Khai báo toàn bộ stack hiện đại: Axum 0.8, Tokio, SQLx (PostgreSQL + UUID + Chrono), Validator, JWT và Tracing JSON. Cấu hình `[profile.release]` giúp giảm 40–60% kích thước binary mà vẫn giữ tốc độ tối đa.',
    dotnetComparison:
      'Tương đương file `.csproj` kết hợp `<PublishTrimmed>true</PublishTrimmed>` và cấu hình tối ưu build Release.',
    highlights: [
      '`lto = "thin"`: Tối ưu xuyên crate (Link-Time Optimization) nhanh gấp nhiều lần `lto = true` mà hiệu năng gần tương đương.',
      '`strip = true`: Gỡ bỏ debug symbols khỏi binary cuối cùng để thu gọn image Docker.',
      '`panic = "abort"`: Loại bỏ bảng unwind giúp binary nhỏ hơn nữa trong microservice.',
    ],
    code: `[package]
name = "order-api"
version = "0.1.0"
edition = "2024"

[dependencies]
axum = "0.8"
tokio = { version = "1.44", features = ["full"] }
tower = "0.5"
tower-http = { version = "0.6", features = ["trace", "cors", "timeout", "request-id"] }

# Serialization & Validation
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
validator = { version = "0.20", features = ["derive"] }

# Database (Compile-time checked SQL)
sqlx = { version = "0.8", features = [
    "runtime-tokio",
    "tls-rustls-ring-webpki",
    "postgres",
    "uuid",
    "chrono",
    "migrate",
] }

# Auth, Types & Error Handling
jsonwebtoken = "9.3"
thiserror = "2.0"
anyhow = "1.0"
uuid = { version = "1.15", features = ["v4", "serde"] }
chrono = { version = "0.4", features = ["serde"] }

# Structured Logging (JSON)
tracing = "0.1"
tracing-subscriber = { version = "0.3", features = ["env-filter", "json"] }

[profile.release]
opt-level = 3
lto = "thin"
codegen-units = 1
strip = true
panic = "abort"`,
  },
  {
    id: 'step-error',
    stepNumber: 'BƯỚC 2',
    title: 'Centralized Error Handling (`AppError` + `IntoResponse`)',
    filename: 'src/error.rs',
    language: 'rust',
    summary:
      'Tập trung toàn bộ chuyển đổi lỗi về một nơi duy nhất. Khi handler trả `Err(AppError::...)` qua toán tử `?`, Axum tự động gọi `into_response()` để log lỗi nội bộ bằng `tracing` và trả về JSON sạch sẽ cho client.',
    dotnetComparison:
      'Thay thế hoàn toàn `GlobalExceptionHandler` + `ProblemDetails` trong ASP.NET Core nhưng không cần Reflection hay `try/catch`.',
    highlights: [
      'Không bao giờ rò rỉ chuỗi lỗi SQL (`sqlx::Error`) ra client — chỉ ghi vào log server với `tracing::error!`.',
      'Tự động map lỗi PostgreSQL Unique Violation (`23505`) sang `409 Conflict`.',
      'Trả về payload JSON thống nhất `{ "code", "message", "details" }`.',
    ],
    code: `use axum::{
    Json,
    http::StatusCode,
    response::{IntoResponse, Response},
};
use serde::Serialize;
use thiserror::Error;
use validator::ValidationErrors;

#[derive(Debug, Error)]
pub enum AppError {
    #[error("Không có quyền truy cập: {0}")]
    Unauthorized(String),

    #[error("Dữ liệu đầu vào không hợp lệ")]
    Validation(#[from] ValidationErrors),

    #[error("Không tìm thấy tài nguyên: {0}")]
    NotFound(String),

    #[error("Xung đột dữ liệu: {0}")]
    Conflict(String),

    #[error("Lỗi cơ sở dữ liệu")]
    Database(#[from] sqlx::Error),

    #[error("Lỗi hệ thống nội bộ")]
    Internal(#[from] anyhow::Error),
}

#[derive(Serialize)]
struct ErrorBody {
    code: &'static str,
    message: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    details: Option<serde_json::Value>,
}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let (status, code, message, details) = match self {
            AppError::Unauthorized(msg) => {
                (StatusCode::UNAUTHORIZED, "UNAUTHORIZED", msg, None)
            }
            AppError::Validation(errs) => {
                let details = serde_json::to_value(errs).ok();
                (
                    StatusCode::BAD_REQUEST,
                    "VALIDATION_ERROR",
                    "Dữ liệu đầu vào không hợp lệ".to_string(),
                    details,
                )
            }
            AppError::NotFound(msg) => (StatusCode::NOT_FOUND, "NOT_FOUND", msg, None),
            AppError::Conflict(msg) => (StatusCode::CONFLICT, "CONFLICT", msg, None),
            AppError::Database(db_err) => {
                // Kiểm tra mã lỗi Unique Constraint của PostgreSQL (23505)
                if let Some(pg_err) = db_err.as_database_error() {
                    if pg_err.code().as_deref() == Some("23505") {
                        return (
                            StatusCode::CONFLICT,
                            Json(ErrorBody {
                                code: "DUPLICATE_RESOURCE",
                                message: "Bản ghi đã tồn tại trong hệ thống".to_string(),
                                details: None,
                            }),
                        )
                            .into_response();
                    }
                }
                tracing::error!(error = ?db_err, "Database operation failed");
                (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    "INTERNAL_ERROR",
                    "Đã xảy ra lỗi hệ thống, vui lòng thử lại sau".to_string(),
                    None,
                )
            }
            AppError::Internal(err) => {
                tracing::error!(error = ?err, "Unexpected internal error");
                (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    "INTERNAL_ERROR",
                    "Đã xảy ra lỗi hệ thống, vui lòng thử lại sau".to_string(),
                    None,
                )
            }
        };

        (status, Json(ErrorBody { code, message, details })).into_response()
    }
}`,
  },
  {
    id: 'step-auth',
    stepNumber: 'BƯỚC 3',
    title: 'Custom Extractor xác thực JWT (`AuthUser`) & `AppState`',
    filename: 'src/middleware/auth.rs',
    language: 'rust',
    summary:
      'Triển khai `FromRequestParts<AppState>` cho struct `AuthUser`. Bất kỳ route handler nào cần bảo vệ chỉ việc thêm tham số `user: AuthUser` — không cần gắn Attribute hay lo quên check null.',
    dotnetComparison:
      'Tương đương `JwtBearerMiddleware` + `[Authorize]` + extension `User.GetUserId()` nhưng được kiểm tra kiểu tĩnh ở mọi endpoint.',
    highlights: [
      'Cố định thuật toán `Algorithm::HS256` chống lỗ hổng JWT Algorithm Confusion (`alg: none`).',
      'Lấy `jwt_secret` trực tiếp từ `AppState` (Zero reflection, zero global mutable state).',
      'Trả về `AppError::Unauthorized` đồng bộ với chuẩn JSON của toàn ứng dụng.',
    ],
    code: `use axum::{
    extract::FromRequestParts,
    http::{header::AUTHORIZATION, request::Parts},
};
use jsonwebtoken::{Algorithm, DecodingKey, Validation, decode};
use serde::Deserialize;
use uuid::Uuid;

use crate::{error::AppError, state::AppState};

#[derive(Debug, Clone)]
pub struct AuthUser {
    pub user_id: Uuid,
    pub email: String,
    pub role: String,
}

#[derive(Debug, Deserialize)]
struct JwtClaims {
    sub: Uuid,
    email: String,
    role: String,
    #[allow(dead_code)]
    exp: usize,
}

impl FromRequestParts<AppState> for AuthUser {
    type Rejection = AppError;

    async fn from_request_parts(
        parts: &mut Parts,
        state: &AppState,
    ) -> Result<Self, Self::Rejection> {
        let auth_header = parts
            .headers
            .get(AUTHORIZATION)
            .and_then(|value| value.to_str().ok())
            .ok_or_else(|| AppError::Unauthorized("Thiếu header Authorization".into()))?;

        let token = auth_header
            .strip_prefix("Bearer ")
            .ok_or_else(|| AppError::Unauthorized("Header phải có dạng 'Bearer <token>'".into()))?;

        let mut validation = Validation::new(Algorithm::HS256);
        validation.validate_exp = true;

        let token_data = decode::<JwtClaims>(
            token,
            &DecodingKey::from_secret(state.jwt_secret.as_bytes()),
            &validation,
        )
        .map_err(|err| {
            tracing::warn!(reason = %err, "JWT verification failed");
            AppError::Unauthorized("Token không hợp lệ hoặc đã hết hạn".into())
        })?;

        Ok(AuthUser {
            user_id: token_data.claims.sub,
            email: token_data.claims.email,
            role: token_data.claims.role,
        })
    }
}`,
  },
  {
    id: 'step-crud-handler',
    stepNumber: 'BƯỚC 4',
    title: 'CRUD Handler + Validation (`validator`) + Database (`SQLx`)',
    filename: 'src/features/orders/handler.rs',
    language: 'rust',
    summary:
      'Triển khai đầy đủ các endpoint `POST /api/v1/orders`, `GET /api/v1/orders/{id}` và `GET /api/v1/orders` với phân trang, kiểm tra ràng buộc đầu vào bằng `validator`, và truy vấn PostgreSQL kiểm tra kiểu tại compile-time bằng `sqlx::query_as!`.',
    dotnetComparison:
      'Gọn như ASP.NET Core Minimal API + FluentValidation + Dapper, nhưng thêm khả năng bắt lỗi sai tên cột SQL ngay khi biên dịch.',
    highlights: [
      '`#[derive(Validate)]` xác thực độ dài chuỗi, khoảng số học trước khi đụng vào DB.',
      '`sqlx::query_as!` tự động bind tham số `$1, $2` chống SQL Injection 100%.',
      'Kiểm tra quyền sở hữu (`WHERE id = $1 AND user_id = $2`) tránh lỗ hổng IDOR.',
    ],
    code: `use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::StatusCode,
    routing::get,
};
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use validator::Validate;

use crate::{error::AppError, middleware::auth::AuthUser, state::AppState};

#[derive(Debug, Deserialize, Validate)]
pub struct CreateOrderDto {
    #[validate(length(min = 3, max = 64, message = "SKU phải từ 3 đến 64 ký tự"))]
    pub sku: String,

    #[validate(range(min = 1, max = 1000, message = "Số lượng phải từ 1 đến 1000"))]
    pub quantity: i32,

    #[validate(range(min = 1_000, message = "Đơn giá tối thiểu là 1.000 VND"))]
    pub unit_price_vnd: i64,
}

#[derive(Debug, Deserialize)]
pub struct ListOrdersQuery {
    #[serde(default = "default_limit")]
    pub limit: i64,
    #[serde(default)]
    pub offset: i64,
}

fn default_limit() -> i64 {
    20
}

#[derive(Debug, Serialize, sqlx::FromRow)]
pub struct OrderDto {
    pub id: Uuid,
    pub user_id: Uuid,
    pub sku: String,
    pub quantity: i32,
    pub total_vnd: i64,
    pub status: String,
    pub created_at: DateTime<Utc>,
}

pub fn routes() -> Router<AppState> {
    Router::new()
        .route("/orders", get(list_orders).post(create_order))
        .route("/orders/{id}", get(get_order))
}

#[tracing::instrument(skip(state, payload), fields(user_id = %user.user_id))]
async fn create_order(
    State(state): State<AppState>,
    user: AuthUser,
    Json(payload): Json<CreateOrderDto>,
) -> Result<(StatusCode, Json<OrderDto>), AppError> {
    payload.validate()?;

    let total_vnd = i64::from(payload.quantity) * payload.unit_price_vnd;

    let created = sqlx::query_as!(
        OrderDto,
        r#"
        INSERT INTO orders (id, user_id, sku, quantity, total_vnd, status)
        VALUES ($1, $2, $3, $4, $5, 'PENDING')
        RETURNING id, user_id, sku, quantity, total_vnd, status, created_at
        "#,
        Uuid::new_v4(),
        user.user_id,
        payload.sku,
        payload.quantity,
        total_vnd
    )
    .fetch_one(&state.db)
    .await?;

    tracing::info!(order_id = %created.id, total_vnd = created.total_vnd, "Order created");
    Ok((StatusCode::CREATED, Json(created)))
}

async fn get_order(
    State(state): State<AppState>,
    user: AuthUser,
    Path(order_id): Path<Uuid>,
) -> Result<Json<OrderDto>, AppError> {
    let order = sqlx::query_as!(
        OrderDto,
        r#"
        SELECT id, user_id, sku, quantity, total_vnd, status, created_at
        FROM orders
        WHERE id = $1 AND user_id = $2
        "#,
        order_id,
        user.user_id
    )
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound(format!("Đơn hàng {order_id} không tồn tại")))?;

    Ok(Json(order))
}

async fn list_orders(
    State(state): State<AppState>,
    user: AuthUser,
    Query(params): Query<ListOrdersQuery>,
) -> Result<Json<Vec<OrderDto>>, AppError> {
    let safe_limit = params.limit.clamp(1, 100);
    let safe_offset = params.offset.max(0);

    let rows = sqlx::query_as!(
        OrderDto,
        r#"
        SELECT id, user_id, sku, quantity, total_vnd, status, created_at
        FROM orders
        WHERE user_id = $1
        ORDER BY created_at DESC
        LIMIT $2 OFFSET $3
        "#,
        user.user_id,
        safe_limit,
        safe_offset
    )
    .fetch_all(&state.db)
    .await?;

    Ok(Json(rows))
}`,
  },
  {
    id: 'step-main',
    stepNumber: 'BƯỚC 5',
    title: 'Structured JSON Logging (`tracing`) & Graceful Shutdown (`SIGTERM`)',
    filename: 'src/main.rs',
    language: 'rust',
    summary:
      'Kết nối toàn bộ hệ thống tại `main.rs`: cấu hình log dạng JSON cho Datadog/Grafana Loki, tạo connection pool PostgreSQL, gắn Tower middleware (CORS, Trace, Timeout), endpoint `/health` và xử lý tắt máy êm ái khi Kubernetes/Docker gửi `SIGTERM`.',
    dotnetComparison:
      'Tương đương `Program.cs` kết hợp Serilog JSON Sink + `IHostApplicationLifetime` xử lý graceful shutdown trên Kubernetes.',
    highlights: [
      '`tracing_subscriber::fmt().json()` xuất structured logs chuẩn cloud observability.',
      '`with_graceful_shutdown(shutdown_signal())` đợi hoàn tất các HTTP request đang bay dở trước khi đóng DB pool.',
      'Chạy `sqlx::migrate!()` tự động kiểm soát schema lúc khởi động (tùy chọn tắt bằng env trên multi-replica).',
    ],
    code: `use std::{net::SocketAddr, sync::Arc, time::Duration};
use axum::{Json, Router, routing::get};
use serde_json::{Value, json};
use sqlx::postgres::PgPoolOptions;
use tokio::signal;
use tower_http::{cors::CorsLayer, timeout::TimeoutLayer, trace::TraceLayer};
use tracing_subscriber::{EnvFilter, layer::SubscriberExt, util::SubscriberInitExt};

mod config;
mod error;
mod features;
mod middleware;
mod state;

use crate::{config::AppConfig, state::AppState};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // 1. Khởi tạo Structured Logging xuất định dạng JSON (đọc RUST_LOG)
    tracing_subscriber::registry()
        .with(EnvFilter::try_from_default_env().unwrap_or_else(|_| {
            "order_api=info,tower_http=info,sqlx::query=warn".into()
        }))
        .with(tracing_subscriber::fmt::layer().json().with_current_span(true))
        .init();

    // 2. Load cấu hình Fail-Fast từ biến môi trường
    let cfg = AppConfig::from_env()?;

    // 3. Kết nối PostgreSQL Connection Pool
    let db = PgPoolOptions::new()
        .max_connections(20)
        .acquire_timeout(Duration::from_secs(5))
        .connect(&cfg.database_url)
        .await?;

    sqlx::migrate!("./migrations").run(&db).await?;

    // 4. Explicit Wiring — Khởi tạo AppState (Dependency Injection tĩnh)
    let state = AppState {
        db,
        jwt_secret: Arc::from(cfg.jwt_secret),
    };

    // 5. Lắp ráp Router + Tower Middleware
    let app = Router::new()
        .route("/health", get(health_check))
        .nest("/api/v1", features::orders::handler::routes())
        .layer(TimeoutLayer::new(Duration::from_secs(15)))
        .layer(TraceLayer::new_for_http())
        .layer(CorsLayer::permissive())
        .with_state(state);

    let addr = SocketAddr::from(([0, 0, 0, 0], cfg.port));
    let listener = tokio::net::TcpListener::bind(addr).await?;
    tracing::info!(%addr, "Order API listening");

    // 6. Khởi chạy server với Graceful Shutdown (Ctrl+C & SIGTERM từ Docker/K8s)
    axum::serve(listener, app)
        .with_graceful_shutdown(shutdown_signal())
        .await?;

    tracing::info!("Server đã dừng hoàn toàn và nhả sạch kết nối");
    Ok(())
}

async fn health_check() -> Json<Value> {
    Json(json!({ "status": "ok", "service": "order-api" }))
}

async fn shutdown_signal() {
    let ctrl_c = async {
        signal::ctrl_c()
            .await
            .expect("Không thể đăng ký trình lắng nghe Ctrl+C");
    };

    #[cfg(unix)]
    let terminate = async {
        signal::unix::signal(signal::unix::SignalKind::terminate())
            .expect("Không thể đăng ký trình lắng nghe SIGTERM")
            .recv()
            .await;
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        _ = ctrl_c => tracing::info!("Nhận tín hiệu Ctrl+C, bắt đầu graceful shutdown..."),
        _ = terminate => tracing::info!("Nhận tín hiệu SIGTERM, bắt đầu graceful shutdown..."),
    }
}`,
  },
]

export const DEPLOY_TABS: DeployTab[] = [
  {
    id: 'docker',
    label: 'Tab A — Docker / Cloud (VPS, K8s, Azure Container Apps)',
    badge: 'Container ~25–35MB',
    tagline:
      'Tối ưu tốc độ build CI/CD bằng `cargo-chef`, biên dịch không cần DB nhờ SQLx Offline Mode (`.sqlx/`) và chạy an toàn bằng non-root user trên `debian:bookworm-slim`.',
    bestFor: [
      'Hệ thống API doanh nghiệp dùng PostgreSQL / Redis / Kafka kết nối dài hạn.',
      'Chạy trên Kubernetes, Azure Container Apps, Fly.io, Railway hoặc VPS Docker Compose.',
      'Cần tận dụng toàn bộ sức mạnh đa luồng của Tokio và bộ nhớ RAM cực thấp (~10–25MB lúc idle).',
    ],
    architectureNote:
      'Bí quyết sống còn khi Dockerize Rust là dùng **cargo-chef**: tách bước tải & biên dịch dependencies (tốn 2–4 phút) thành một Docker layer cache riêng. Khi bạn sửa code trong `src/`, các lần build sau chỉ mất **5–15 giây**!',
    files: [
      {
        title: 'Multi-stage Dockerfile chuẩn Production (cargo-chef + SQLx Offline + non-root)',
        filename: 'Dockerfile',
        language: 'dockerfile',
        code: `# syntax=docker/dockerfile:1.7

# ---- Stage 1: Chuẩn bị cargo-chef ----
FROM lukemathwalker/cargo-chef:latest-rust-1-bookworm AS chef
WORKDIR /app

# ---- Stage 2: Tạo công thức dependency (recipe.json) ----
FROM chef AS planner
COPY . .
RUN cargo chef prepare --recipe-path recipe.json

# ---- Stage 3: Cache dependencies & Build binary Release ----
FROM chef AS builder
COPY --from=planner /app/recipe.json recipe.json

# Tầng này được Docker cache gần như vĩnh viễn trừ khi Cargo.toml/Cargo.lock đổi
RUN cargo chef cook --release --recipe-path recipe.json

# Copy mã nguồn + thư mục .sqlx/ cho SQLx Offline Mode
COPY . .
ENV SQLX_OFFLINE=true
RUN cargo build --release --bin order-api

# ---- Stage 4: Runtime Image tối giản & Non-root (~30MB) ----
FROM debian:bookworm-slim AS runtime
WORKDIR /app

# Cài chứng chỉ TLS (ca-certificates) cho HTTPS outbound & tạo non-root user
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \\
    && rm -rf /var/lib/apt/lists/* \\
    && useradd --create-home --shell /usr/sbin/nologin appuser

COPY --from=builder /app/target/release/order-api /usr/local/bin/order-api

USER appuser
ENV RUST_LOG=order_api=info,tower_http=info
ENV PORT=8080
EXPOSE 8080

ENTRYPOINT ["/usr/local/bin/order-api"]`,
      },
      {
        title: 'Migration SQL đi kèm cho bảng orders',
        filename: 'migrations/20260101000000_create_orders.sql',
        language: 'sql',
        code: `CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    sku VARCHAR(64) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    total_vnd BIGINT NOT NULL CHECK (total_vnd > 0),
    status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_user_created
    ON orders (user_id, created_at DESC);`,
      },
    ],
    commands: {
      title: 'Quy trình chuẩn bị SQLx Offline & Build/Run Container',
      filename: 'terminal',
      language: 'bash',
      code: `# 1. Cài sqlx-cli một lần duy nhất trên máy dev
cargo install sqlx-cli --no-default-features --features rustls,postgres

# 2. Sinh metadata .sqlx/ từ DB local rồi commit thư mục .sqlx/ lên Git
export DATABASE_URL="postgres://postgres:postgres@localhost:5432/orders_db"
cargo sqlx migrate run
cargo sqlx prepare

# 3. Build Docker image chuẩn production (chỉ cần .sqlx/, không cần DB lúc build!)
docker build -t order-api:1.0.0 .

# 4. Chạy container với biến môi trường production
docker run --rm -p 8080:8080 \\
  -e DATABASE_URL="postgres://user:pass@host.docker.internal:5432/orders_db" \\
  -e JWT_SECRET="super-strong-256-bit-secret" \\
  order-api:1.0.0`,
    },
  },
  {
    id: 'cloudflare',
    label: 'Tab B — Serverless Cloudflare Workers & Pages (WASM + D1)',
    badge: '0ms Cold Start · Edge',
    tagline:
      'Biên dịch Rust sang WebAssembly (WASM) chạy trực tiếp trên mạng lưới 300+ điểm Edge toàn cầu của Cloudflare, kết nối cơ sở dữ liệu SQLite phân tán **Cloudflare D1** với chi phí gần như bằng 0.',
    bestFor: [
      'API toàn cầu cần độ trễ cực thấp (Edge), webhook, BFF (Backend-for-Frontend) hoặc SaaS chi phí tối ưu.',
      'Không muốn vận hành server, Docker, Kubernetes hay cấu hình auto-scaling.',
      'Kết hợp hoàn hảo cùng Frontend tĩnh triển khai trên **Cloudflare Pages**.',
    ],
    architectureNote:
      'Trên Cloudflare Workers, mã Rust chạy trong V8 Isolate **đơn luồng (single-threaded)** nên bạn dùng crate `worker` (`workers-rs`) thay vì Tokio multi-thread, đồng thời bật `opt-level = "s"` để gói WASM siêu gọn nhẹ.',
    files: [
      {
        title: 'Cargo.toml tối ưu kích thước WASM cho workers-rs',
        filename: 'Cargo.toml',
        language: 'toml',
        code: `[package]
name = "order-edge-worker"
version = "0.1.0"
edition = "2024"

[lib]
crate-type = ["cdylib"]

[dependencies]
worker = { version = "0.5", features = ["d1"] }
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
uuid = { version = "1.15", features = ["v4", "js", "serde"] }

[profile.release]
opt-level = "s"   # Tối ưu ưu tiên kích thước file .wasm nhỏ nhất
lto = true
strip = true
codegen-units = 1`,
      },
      {
        title: 'Cấu hình wrangler.toml gắn Cloudflare D1 Database',
        filename: 'wrangler.toml',
        language: 'toml',
        code: `name = "order-edge-worker"
main = "build/worker/shim.mjs"
compatibility_date = "2025-12-01"

[build]
command = "cargo install -q worker-build && worker-build --release"

[[d1_databases]]
binding = "DB"
database_name = "orders-edge-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"`,
      },
      {
        title: 'Edge API Router truy vấn Cloudflare D1 bằng Rust (`workers-rs`)',
        filename: 'src/lib.rs',
        language: 'rust',
        code: `use serde::{Deserialize, Serialize};
use uuid::Uuid;
use worker::*;

#[derive(Deserialize)]
struct CreateOrderInput {
    sku: String,
    quantity: i64,
    unit_price_vnd: i64,
}

#[derive(Serialize, Deserialize)]
struct OrderRow {
    id: String,
    sku: String,
    quantity: i64,
    total_vnd: i64,
    status: String,
}

#[event(fetch)]
async fn fetch(req: Request, env: Env, _ctx: Context) -> Result<Response> {
    let router = Router::new();

    router
        .get_async("/api/v1/health", |_req, _ctx| async {
            Response::from_json(&serde_json::json!({
                "status": "ok",
                "runtime": "cloudflare-workers-wasm"
            }))
        })
        .get_async("/api/v1/orders", |_req, ctx| async move {
            let db = ctx.env.d1("DB")?;
            let result = db
                .prepare("SELECT id, sku, quantity, total_vnd, status FROM orders ORDER BY rowid DESC LIMIT 20")
                .all()
                .await?;
            let orders: Vec<OrderRow> = result.results()?;
            Response::from_json(&orders)
        })
        .post_async("/api/v1/orders", |mut req, ctx| async move {
            let input: CreateOrderInput = req.json().await?;
            if input.sku.trim().len() < 3 || input.quantity <= 0 {
                return Response::error("SKU hoặc số lượng không hợp lệ", 400);
            }

            let id = Uuid::new_v4().to_string();
            let total_vnd = input.quantity * input.unit_price_vnd;
            let db = ctx.env.d1("DB")?;

            db.prepare(
                "INSERT INTO orders (id, sku, quantity, total_vnd, status) VALUES (?1, ?2, ?3, ?4, 'PENDING')"
            )
            .bind(&[
                id.clone().into(),
                input.sku.clone().into(),
                (input.quantity as f64).into(),
                (total_vnd as f64).into(),
            ])?
            .run()
            .await?;

            let created = OrderRow {
                id,
                sku: input.sku,
                quantity: input.quantity,
                total_vnd,
                status: "PENDING".to_string(),
            };
            Ok(Response::from_json(&created)?.with_status(201))
        })
        .run(req, env)
        .await
}`,
      },
    ],
    commands: {
      title: 'Khởi tạo D1, chạy Dev cục bộ & Deploy thẳng lên Cloudflare Edge',
      filename: 'terminal',
      language: 'bash',
      code: `# 1. Đăng nhập Cloudflare CLI
npx wrangler login

# 2. Tạo database Cloudflare D1 (copy database_id vào wrangler.toml)
npx wrangler d1 create orders-edge-db

# 3. Áp dụng bảng orders lên D1 (local và remote)
npx wrangler d1 execute orders-edge-db --local \\
  --command "CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, sku TEXT NOT NULL, quantity INTEGER NOT NULL, total_vnd INTEGER NOT NULL, status TEXT NOT NULL);"
npx wrangler d1 execute orders-edge-db --remote \\
  --command "CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, sku TEXT NOT NULL, quantity INTEGER NOT NULL, total_vnd INTEGER NOT NULL, status TEXT NOT NULL);"

# 4. Chạy thử local với giả lập Cloudflare Edge + D1
npx wrangler dev

# 5. Biên dịch WASM tối ưu & deploy toàn cầu trong vài giây
npx wrangler deploy`,
    },
  },
]
