# fe-ucms

Frontend công khai của hệ thống UCMS dành cho khách du lịch: xem tour, điểm đến, cẩm nang và gửi yêu cầu giữ chỗ tour trực tuyến.

## Mục lục

1. [Tổng quan](#1-tổng-quan)
2. [Chức năng chính](#2-chức-năng-chính)
3. [Công nghệ](#3-công-nghệ)
4. [Kiến trúc hệ thống](#4-kiến-trúc-hệ-thống)
5. [Cấu trúc dự án](#5-cấu-trúc-dự-án)
6. [Yêu cầu môi trường](#6-yêu-cầu-môi-trường)
7. [Bắt đầu](#7-bắt-đầu)
8. [Cấu hình môi trường](#8-cấu-hình-môi-trường)
9. [Scripts](#9-scripts)
10. [Routing và các trang](#10-routing-và-các-trang)
11. [Xác thực và phân quyền](#11-xác-thực-và-phân-quyền)
12. [Dữ liệu, form và xử lý lỗi](#12-dữ-liệu-form-và-xử-lý-lỗi)
13. [Đa ngôn ngữ](#13-đa-ngôn-ngữ)
14. [Giao diện và design system](#14-giao-diện-và-design-system)
15. [Dữ liệu mẫu (mockData)](#15-dữ-liệu-mẫu-mockdata)
16. [Bảo mật và tuân thủ](#16-bảo-mật-và-tuân-thủ)
17. [Quy ước code](#17-quy-ước-code)
18. [Kiểm thử](#18-kiểm-thử)
19. [CI/CD và triển khai](#19-cicd-và-triển-khai)
20. [Git workflow](#20-git-workflow)
21. [Xử lý sự cố thường gặp](#21-xử-lý-sự-cố-thường-gặp)
22. [Tài liệu liên quan](#22-tài-liệu-liên-quan)

## 1. Tổng quan

**fe-ucms** là website công khai (customer-facing) của UCMS, viết bằng Next.js App Router. Khách du lịch dùng site này để:

- tìm và xem tour của các công ty lữ hành, điểm đến, cẩm nang du lịch;
- đăng nhập, gửi và theo dõi yêu cầu giữ chỗ tour của mình.

Thương hiệu hiển thị hiện là tạm ("Ovenote Du lịch", lấy từ prototype thiết kế), cấu hình trong `src/shared/config/site.ts`.

## 2. Chức năng chính

Chỉ liệt kê những gì đã chạy được trong code. Backend mới nối điểm đến và cẩm nang (bắt buộc đặt `API_BASE_URL`, hai phần này không còn dữ liệu mẫu); mọi dữ liệu còn lại lấy từ dữ liệu mẫu trong `src/mock-data` (xem [mục 15](#15-dữ-liệu-mẫu-mockdata) và [ADR 0013](docs/decisions/0013-backend-customer-api-incremental.md)).

### Trang chủ (`features/home`)

- Ô tìm tour theo điểm đến, tháng khởi hành và số ngày; gửi sang trang danh sách tour.
- Điểm đến được đặt nhiều, tour sắp khởi hành, ba bước đặt tour, cẩm nang du lịch, đơn vị lữ hành.
- Render ở server, dữ liệu dựng từ danh mục mẫu (`src/mock-data/catalog.ts`): điểm đến, tour, bài viết, đơn vị lữ hành.

### Tour (`features/tours`)

- Danh sách tour render ở server (tốt cho SEO): tìm theo từ khoá, lọc theo điểm đến, tháng, số ngày; sắp xếp theo giá hoặc số ngày; phân trang bằng link.
- Toàn bộ trạng thái nằm trên URL (`?keyword=&destination=&month=&duration=&sort=&page=`), chia sẻ link giữ nguyên kết quả.

### Yêu cầu đặt chỗ (`features/bookings`, cần đăng nhập)

- Danh sách yêu cầu của tôi: tìm theo từ khoá, lọc theo trạng thái, sắp xếp, phân trang; trạng thái lưu trên URL. Số điện thoại và email được che.
- Tạo yêu cầu: chọn tour, ngày khởi hành, số người lớn và trẻ em, thông tin liên hệ, ghi chú; hiển thị tạm tính tổng tiền.
- Sửa và huỷ yêu cầu: chỉ khi yêu cầu còn ở trạng thái `pending` (hàm API cũng kiểm tra, trả lỗi 409). Huỷ có hộp thoại xác nhận.
- Quy tắc nghiệp vụ nằm trong schema của form: ngày khởi hành cách hôm nay ít nhất 3 ngày, tổng số khách tối đa 20.
- Cảnh báo khi rời trang mà form chưa lưu.
- Dữ liệu tạo, sửa, huỷ chỉ nằm trong bộ nhớ trình duyệt, mất khi tải lại trang.
- Trạng thái yêu cầu: `pending`, `confirmed`, `cancelled`, `completed`.

### Tài khoản (`features/auth`)

- Đăng nhập bằng tên đăng nhập và mật khẩu (tài khoản mẫu), quay lại trang trước đó sau khi đăng nhập.
- Quên mật khẩu, đặt lại mật khẩu, đổi mật khẩu (Server Action trên tài khoản mẫu).
- Đăng xuất từ menu người dùng.

### Chức năng chung

- Hai ngôn ngữ Việt và Anh, chuyển ngôn ngữ ngay trên header.
- Banner đồng ý cookie và trang chính sách bảo vệ dữ liệu cá nhân (`/privacy`).
- Trang lỗi 404, 500, không có quyền; `robots.txt` và `sitemap.xml` theo môi trường.
- Trang `/ui-kit` liệt kê toàn bộ component giao diện với dữ liệu mẫu (không có ở production).

## 3. Công nghệ

Mọi phiên bản trong `package.json` được khoá chính xác (`save-exact`, không có `^` hay `~`), nên phiên bản khai báo trùng với phiên bản đã resolve trong `pnpm-lock.yaml`.

| Nhóm            | Công nghệ                                                      | Phiên bản                   | Mục đích                                                 |
| --------------- | -------------------------------------------------------------- | --------------------------- | -------------------------------------------------------- |
| Framework       | Next.js (App Router, Turbopack)                                | 16.5.1                      | Routing, render server/client, middleware, route handler |
| Thư viện UI     | React / React DOM                                              | 19.3.1                      | Xây dựng giao diện                                       |
| Ngôn ngữ        | TypeScript (strict)                                            | 6.0.3                       | Kiểu tĩnh                                                |
| Runtime         | Node.js                                                        | 26 (`.nvmrc`), tối thiểu 24 | Chạy dev server, build, server production                |
| Package manager | pnpm                                                           | 12.8.1                      | Quản lý dependency (khai báo trong `packageManager`)     |
| Xác thực        | next-auth                                                      | 4.24.15                     | Đăng nhập Credentials, phiên JWT trong cookie httpOnly   |
| Dữ liệu server  | TanStack Query                                                 | 5.108.7                     | Cache, gọi lại, mutation cho trang client                |
| Form            | React Hook Form                                                | 7.93.0                      | Quản lý form                                             |
| Validation      | Zod / @hookform/resolvers                                      | 4.6.7 / 7.0.12              | Schema validate form và biến môi trường                  |
| Đa ngôn ngữ     | next-intl                                                      | 4.17.1                      | Routing theo ngôn ngữ, dịch chuỗi, định dạng             |
| Styling         | Tailwind CSS / @tailwindcss/turbopack                          | 4.3.3                       | CSS utility, token màu trong `globals.css`               |
| Component       | shadcn/ui (style `radix-nova`) / radix-ui                      | 4.24.1 / 1.8.4              | Component nền có khả năng truy cập                       |
| Tiện ích style  | class-variance-authority, clsx, tailwind-merge, tw-animate-css | 0.7.1, 2.1.1, 3.7.3, 1.4.0  | Biến thể component, ghép class, animation                |
| Icon            | lucide-react                                                   | 1.89.0                      | Icon                                                     |
| Thông báo       | sonner                                                         | 2.0.8                       | Toast                                                    |
| Ngày giờ        | Day.js (plugin utc, timezone)                                  | 1.11.23                     | Định dạng ngày theo `Asia/Ho_Chi_Minh`                   |
| Dữ liệu         | Dữ liệu mẫu TypeScript (`src/mock-data`)                       | –                           | Thay cho backend khi chưa có API                         |
| Lint            | ESLint / eslint-config-next / eslint-plugin-boundaries         | 9.39.5 / 16.5.1 / 7.4.5     | Lint code và quy tắc kiến trúc                           |
| Format          | Prettier / prettier-plugin-tailwindcss                         | 3.10.2 / 0.8.1              | Định dạng code, sắp xếp class Tailwind                   |
| Git hooks       | Husky / lint-staged / commitlint                               | 9.1.7 / 17.7.0 / 21.3.0     | Lint trước commit, kiểm tra commit message               |
| CI              | GitHub Actions                                                 | –                           | Kiểm tra mỗi PR                                          |
| Hosting         | Vercel                                                         | –                           | Triển khai                                               |

Một số gói cố ý giữ bản thấp hơn bản mới nhất:

- `eslint` 9 thay vì 10 và `typescript` 6 thay vì 7: plugin của `eslint-config-next` và `typescript-eslint` chưa hỗ trợ bản mới ([ADR 0005](docs/decisions/0005-eslint9-typescript6.md)).
- `next-auth` 4 thay vì Auth.js v5 vì v5 vẫn đang beta ([ADR 0002](docs/decisions/0002-next-auth-v4.md)).

Không có thư viện quản lý state toàn cục (Redux, Zustand…): dữ liệu server nằm trong TanStack Query, trạng thái danh sách nằm trên URL, phiên nằm trong next-auth.

## 4. Kiến trúc hệ thống

### Tổng quan

Ứng dụng chia theo **feature** trên nền Next.js App Router. Không có BFF: hàm trong `api/` của từng feature đọc thẳng dữ liệu mẫu trong `src/mock-data` ([ADR 0012](docs/decisions/0012-mock-data-no-bff.md)) hoặc, với phần đã nối, chỉ gọi backend từ server (`API_BASE_URL` bắt buộc) qua `src/shared/api/http.server.ts` ([ADR 0013](docs/decisions/0013-backend-customer-api-incremental.md)).

```mermaid
flowchart LR
  subgraph Browser["Trình duyệt"]
    CC["Client Component<br/>(TanStack Query)"]
    CAPI["api/*-api.ts<br/>dữ liệu trong bộ nhớ trình duyệt"]
  end

  subgraph Next["Next.js server (fe-ucms)"]
    MW["proxy.ts<br/>locale, chặn route, CSP nonce"]
    RSC["Server Component"]
    SAPI["api/*.server.ts"]
    ACT["Server Action<br/>(quên, đặt lại, đổi mật khẩu)"]
    AUTH["/api/auth/*<br/>next-auth"]
    USERS["users.server.ts<br/>tài khoản mẫu"]
  end

  DATA[("src/mock-data<br/>catalog.ts, bookings.ts")]

  Browser -->|request trang| MW --> RSC --> SAPI --> DATA
  CC --> CAPI --> DATA
  CC -->|đăng nhập, phiên| AUTH --> USERS
  CC --> ACT --> USERS
```

### Phân lớp

| Lớp        | Thư mục          | Trách nhiệm                                                                              |
| ---------- | ---------------- | ---------------------------------------------------------------------------------------- |
| Route      | `src/app`        | File route mỏng: ghép page của feature, `generateMetadata`, layout. Không chứa nghiệp vụ |
| Feature    | `src/features/*` | Nghiệp vụ: kiểu dữ liệu, schema, gọi API, component, page. Chỉ lộ ra qua `index.ts`      |
| Layout     | `src/layouts`    | Khung trang công khai, trang đăng nhập, trang trạng thái                                 |
| Shared     | `src/shared`     | Hạ tầng dùng chung: tầng API, xác thực, cấu hình, i18n, component UI, hook, tiện ích     |
| Locales    | `src/locales`    | Chuỗi dịch `vi.json`, `en.json`                                                          |
| Mock data  | `src/mock-data`  | Dữ liệu mẫu thay cho backend; không import gì của app                                    |
| Middleware | `src/proxy.ts`   | Chạy trước mọi request trang                                                             |

Chiều phụ thuộc được ESLint ép buộc (`eslint-plugin-boundaries`, [ADR 0008](docs/decisions/0008-feature-boundaries.md)):

```mermaid
flowchart TD
  app --> features["features/* (qua index.ts)"]
  app --> layouts
  app --> shared
  features --> shared
  layouts --> shared
  shared --> locales
  features --> locales
  features --> mockdata["mock-data"]
  shared -->|chỉ auth| mockdata
  entry["proxy.ts, instrumentation.ts"] --> shared
```

Feature **không được** import feature khác; phần hai feature cùng cần thì chuyển xuống `shared`. `shared` không import lên lớp trên. `mock-data` không import gì ngoài chính nó.

### Hai kiểu render

| Kiểu             | Dùng cho                                  | Cách lấy dữ liệu                              | Mẫu                     |
| ---------------- | ----------------------------------------- | --------------------------------------------- | ----------------------- |
| Server Component | Trang công khai cần SEO (trang chủ, tour) | Hàm trong `api/<x>.server.ts`; form GET, link | `src/features/tours`    |
| Client Component | Trang sau đăng nhập, có form (đặt chỗ)    | Hàm trong `api/<x>-api.ts` + TanStack Query   | `src/features/bookings` |

### Tầng dữ liệu

- **Không gọi `fetch` trực tiếp** (lint chặn). Component và page chỉ gọi hàm trong `api/` của feature; chỉ các hàm này mới đọc `src/mock-data`.
- Hàm API giữ hình dạng của một API thật: async, danh sách trả `Page<T>` (trang bắt đầu từ 1, dựng bằng `paginate` trong `@/shared/api/paginate`), lỗi ném `ApiError` (`status`, `code`, `message`, `fieldErrors`) với mã kiểu HTTP: 404 không tìm thấy, 409 xung đột trạng thái, 422 lỗi field. Khi có backend, chỉ cần thay thân hàm, component không đổi.
- Hàm phía client (ví dụ `bookings-api.ts`) giữ dữ liệu trong biến module ở trình duyệt và chờ khoảng 150 ms để giao diện loading vẫn hiện như thật.
- Việc cần bí mật (mật khẩu) chạy ở server: next-auth (`/api/auth/*`) và Server Action (`features/auth/api/auth-actions.ts`) đọc `src/mock-data/users.server.ts`, file có `import "server-only"`.

## 5. Cấu trúc dự án

```text
fe-ucms/
├── .claude/skills/add-feature/   # Skill Claude Code: thêm feature theo mẫu
├── .github/workflows/ci.yml      # CI: format, lint, typecheck, build, audit
├── .husky/                       # Git hooks: pre-commit, commit-msg
├── docs/
│   ├── adding-a-feature.md       # Hướng dẫn thêm feature
│   └── decisions/                # Quyết định kiến trúc (ADR)
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── [locale]/
│   │   │   ├── (site)/           # Trang chính: home, tours, account/*, privacy, ui-kit
│   │   │   ├── (auth)/           # login, forgot-password, reset-password
│   │   │   ├── [...rest]/        # Đường dẫn không tồn tại → 404
│   │   │   ├── error.tsx         # Trang lỗi 500
│   │   │   └── not-found.tsx     # Trang 404
│   │   ├── api/auth/             # Route handler next-auth
│   │   ├── global-error.tsx      # Lỗi ở layout gốc
│   │   ├── globals.css           # Tailwind, token màu
│   │   └── robots.ts, sitemap.ts
│   ├── features/                 # Mỗi nghiệp vụ một thư mục: auth, home, tours, bookings, ui-kit
│   │   └── <feature>/
│   │       ├── types/            # Kiểu dữ liệu, schema Zod, hằng số lọc/sắp xếp
│   │       ├── api/              # Hàm lấy dữ liệu (đọc mock-data), query key, hook TanStack Query
│   │       ├── components/       # Bảng, form, bộ lọc của feature
│   │       ├── pages/            # Component cấp trang
│   │       └── index.ts          # Public API: chỉ export page
│   ├── layouts/                  # site/ (header, footer, menu), auth/, system/
│   ├── shared/
│   │   ├── api/                  # ApiError, Page<T>, paginate, query client
│   │   ├── auth/                 # next-auth options, phiên, quyền, <Can>, usePermission
│   │   ├── config/               # env.server.ts, csp.ts, site.ts, site-url.server.ts
│   │   ├── hooks/                # useListUrlState, useUnsavedChanges, useDebouncedValue, useApiErrorMessage
│   │   ├── i18n/                 # routing, Link/useRouter giữ ngôn ngữ, metadata
│   │   ├── providers/            # Provider gốc: phiên, query client, toast
│   │   ├── ui/                   # Component UI; form/, data-table/, feedback/
│   │   └── utils/                # cn, format, validation
│   ├── locales/                  # vi.json, en.json
│   ├── mock-data/                # Dữ liệu mẫu: catalog.ts, bookings.ts, users.server.ts
│   ├── proxy.ts                  # Middleware
│   └── instrumentation.ts        # Kiểm tra env lúc khởi động
├── .env.example                  # Mẫu biến môi trường
├── eslint.config.mjs             # ESLint và quy tắc kiến trúc
├── next.config.ts                # Security header, next-intl, Tailwind loader
├── AGENTS.md                     # Quy tắc cho người và AI coding agent
└── package.json
```

Các thư mục `src/app`, `src/features`, `src/shared`, `src/shared/api`, `src/shared/auth`, `src/mock-data` có `AGENTS.md` riêng mô tả quy tắc của vùng đó.

## 6. Yêu cầu môi trường

| Công cụ | Phiên bản                        | Ghi chú                                                                                       |
| ------- | -------------------------------- | --------------------------------------------------------------------------------------------- |
| Node.js | 26 (theo `.nvmrc`), tối thiểu 24 | `engine-strict=true`: Node thấp hơn 24 sẽ bị từ chối khi cài                                  |
| pnpm    | 12.8.1                           | Bật bằng `corepack enable`; corepack tự dùng đúng bản trong `packageManager`                  |
| Git     | Bản bất kỳ còn hỗ trợ            | Hook Husky được cài tự động khi `pnpm install`                                                |
| Backend | Bắt buộc                         | Đặt `API_BASE_URL`: điểm đến và cẩm nang chỉ đọc từ backend; phần còn lại đọc `src/mock-data` |

## 7. Bắt đầu

**1. Clone repository**

```bash
git clone https://github.com/utech-develop/fe-ucms.git
cd fe-ucms
```

**2. Cài dependency**

```bash
corepack enable
pnpm install
```

**3. Cấu hình biến môi trường**

```bash
cp .env.example .env.local        # PowerShell: Copy-Item .env.example .env.local
```

Tạo khoá phiên rồi điền vào `NEXTAUTH_SECRET` trong `.env.local`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

**4. Chạy dev server**

```bash
pnpm dev
```

**5. Truy cập** <http://localhost:3000> (tiếng Anh: <http://localhost:3000/en>).

Đăng nhập bằng tài khoản demo **`demo` / `Demo@12345`**. Tài khoản này chỉ tồn tại trong dữ liệu mẫu (`src/mock-data/users.server.ts`); trang đăng nhập hiện gợi ý khi `APP_ENV` khác `production`.

## 8. Cấu hình môi trường

Mọi biến được đọc **ở server** và kiểm tra bằng Zod lúc khởi động (`src/shared/config/env.server.ts`): thiếu hoặc sai thì app dừng với thông báo rõ ràng. Dự án không dùng `NEXT_PUBLIC_*`, nên cùng một bản build dùng được cho nhiều môi trường; cấu hình cần ở client được truyền từ server qua props.

| Biến              | Mô tả                                                                                                                                                                                                                                                  | Bắt buộc | Ví dụ                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | --------------------------------- |
| `APP_ENV`         | `dev`, `staging` hoặc `production` (mặc định `dev`). Chỉ `production` cho robots index; `production` ẩn `/ui-kit` và gợi ý tài khoản demo                                                                                                              | Không    | `dev`                             |
| `NEXTAUTH_SECRET` | Khoá mã hoá cookie phiên, ít nhất 32 ký tự. Mỗi môi trường một khoá riêng                                                                                                                                                                              | Có       | _(sinh ngẫu nhiên)_               |
| `NEXTAUTH_URL`    | Địa chỉ công khai của app, dùng cho đăng nhập, canonical, sitemap. Trên Vercel có thể bỏ trống                                                                                                                                                         | Không    | `http://localhost:3000`           |
| `API_BASE_URL`    | Địa chỉ gốc của backend, không kèm đường dẫn. Thiếu hoặc sai dạng thì server báo lỗi cấu hình khi khởi động. Hiện chỉ điểm đến và cẩm nang đọc từ backend, không còn dữ liệu mẫu ([ADR 0013](docs/decisions/0013-backend-customer-api-incremental.md)) | Có       | `https://api.lienketstudio.io.vn` |

Các môi trường:

| Môi trường | `APP_ENV`    | Gợi ý tài khoản demo | Robots     | `/ui-kit` |
| ---------- | ------------ | -------------------- | ---------- | --------- |
| Local      | `dev`        | Có                   | Chặn index | Có        |
| Preview    | `staging`    | Có                   | Chặn index | Có        |
| Production | `production` | Không                | Cho index  | Không     |

Không commit `.env.local` hay bất kỳ secret thật nào; `.gitignore` đã chặn mọi file `.env*` trừ `.env.example`. Thêm biến mới thì khai báo trong schema của `env.server.ts` và trong `.env.example`.

## 9. Scripts

| Lệnh                | Mô tả                                                               |
| ------------------- | ------------------------------------------------------------------- |
| `pnpm dev`          | Chạy dev server (Turbopack) ở cổng 3000                             |
| `pnpm build`        | Build production                                                    |
| `pnpm start`        | Chạy bản production đã build                                        |
| `pnpm lint`         | ESLint toàn dự án, không chấp nhận cảnh báo (gồm quy tắc kiến trúc) |
| `pnpm lint:fix`     | ESLint và tự sửa những lỗi sửa được                                 |
| `pnpm typecheck`    | Sinh kiểu cho route (`next typegen`) rồi chạy `tsc --noEmit`        |
| `pnpm format`       | Prettier định dạng toàn bộ                                          |
| `pnpm format:check` | Kiểm tra định dạng (dùng trong CI)                                  |
| `pnpm prepare`      | Cài Git hooks (Husky); tự chạy sau `pnpm install`                   |

Một thay đổi được coi là xong khi `pnpm lint && pnpm typecheck` đều qua và luồng liên quan đã được thử trên trình duyệt ở cả `/` và `/en`.

## 10. Routing và các trang

URL tiếng Việt không có tiền tố, tiếng Anh thêm `/en` (ví dụ `/en/tours`). Thư mục `(site)`, `(auth)` là route group, không xuất hiện trên URL.

| URL                           | Truy cập               | Nội dung                          |
| ----------------------------- | ---------------------- | --------------------------------- |
| `/`                           | Công khai              | Trang chủ                         |
| `/tours`                      | Công khai              | Danh sách tour                    |
| `/privacy`                    | Công khai              | Chính sách bảo vệ dữ liệu cá nhân |
| `/forbidden`                  | Công khai              | Thông báo không có quyền          |
| `/login`                      | Chỉ khi chưa đăng nhập | Đăng nhập                         |
| `/forgot-password`            | Chỉ khi chưa đăng nhập | Quên mật khẩu                     |
| `/reset-password`             | Chỉ khi chưa đăng nhập | Đặt lại mật khẩu                  |
| `/account/bookings`           | Cần đăng nhập          | Danh sách yêu cầu đặt chỗ         |
| `/account/bookings/new`       | Cần đăng nhập          | Tạo yêu cầu                       |
| `/account/bookings/[id]/edit` | Cần đăng nhập          | Sửa yêu cầu                       |
| `/account/change-password`    | Cần đăng nhập          | Đổi mật khẩu                      |
| `/ui-kit`                     | Không có ở production  | Danh mục component                |

Đường dẫn khác hiện trang 404 theo ngôn ngữ. Điều hướng trong code dùng `Link`, `useRouter`, `redirect` từ `@/shared/i18n/navigation` để giữ ngôn ngữ.

## 11. Xác thực và phân quyền

```mermaid
sequenceDiagram
  participant B as Trình duyệt
  participant N as Next.js (next-auth)
  participant U as users.server.ts
  B->>N: Đăng nhập (username, password)
  N->>U: Tìm tài khoản, so mật khẩu
  U-->>N: user, roles, permissions
  N-->>B: Cookie phiên httpOnly (JWT mã hoá, chứa user)
  B->>N: Vào /account/* (proxy.ts đọc cookie)
  N-->>B: Trang, hoặc chuyển tới /login?callbackUrl=…
```

- **next-auth v4**, provider Credentials, so tên đăng nhập và mật khẩu với tài khoản mẫu trong `src/mock-data/users.server.ts`. Phiên là JWT mã hoá trong cookie httpOnly; `session` gửi xuống client chỉ có `user`. Chưa có access token hay refresh token vì chưa có backend.
- **Mật khẩu** chỉ nằm ở server. Quên, đặt lại và đổi mật khẩu chạy bằng Server Action; mật khẩu mới lưu trong bộ nhớ server, mất khi khởi động lại.
- **Chặn route** ở `src/proxy.ts`: khách chưa đăng nhập vào `/account/*` bị chuyển tới trang đăng nhập; người đã đăng nhập vào trang đăng nhập bị chuyển đi. Danh sách nằm trong `src/shared/auth/paths.ts`. `callbackUrl` luôn qua `safeCallbackUrl` để chống open redirect.
- **Phân quyền (RBAC):** role duy nhất là `customer`; quyền chi tiết lấy từ `user.permissions` của tài khoản:

  | Quyền            | Ý nghĩa             |
  | ---------------- | ------------------- |
  | `booking:read`   | Xem yêu cầu đặt chỗ |
  | `booking:create` | Tạo yêu cầu         |
  | `booking:update` | Sửa yêu cầu         |
  | `booking:cancel` | Huỷ yêu cầu         |
  | `profile:update` | Cập nhật tài khoản  |

  Ẩn nút và menu bằng `<Can permission="booking:create">` hoặc `usePermission(...)`. Đây chỉ là ẩn giao diện; khi có backend, **backend phải là nơi kiểm tra quyền cuối cùng**. Quyền mới khai báo trong `KnownPermission` (`src/shared/auth/types.ts`) và thêm vào tài khoản mẫu.

- Lộ trình chuyển sang OAuth: [ADR 0011](docs/decisions/0011-auth-providers.md).

## 12. Dữ liệu, form và xử lý lỗi

### Dữ liệu và trạng thái

- Ở client, dữ liệu server chỉ đi qua **TanStack Query**: key dạng `["bookings", "list", params]`, mutation xong thì `invalidateQueries` key gốc. Không chép dữ liệu API vào `useState`.
- Mặc định: `staleTime` 30 giây, không gọi lại khi focus cửa sổ, chỉ thử lại lỗi mạng và 5xx (tối đa 2 lần), không thử lại mutation.
- Trạng thái danh sách (trang, cỡ trang, sắp xếp, bộ lọc) nằm trên URL qua `useListUrlState`; ô tìm kiếm dùng `useDebouncedValue`.

### Form và validation

- React Hook Form + Zod. Schema dựng từ bộ rule dùng chung `rules` (`@/shared/utils/validation`: `requiredText`, `optionalText`, `requiredSelect`, `email`, `phoneVn`, `int`, `password`, `strongPassword`) với hàm dịch, nên thông báo lỗi theo ngôn ngữ đang dùng.
- Field dùng chung: `TextField`, `NumberField`, `SelectField`, `TextareaField` (`@/shared/ui/form/form-fields`).
- Quy tắc nghiệp vụ kiểm tra được ở client nằm trong schema. Lỗi 422 (`ApiError` có `fieldErrors`, ví dụ sai mật khẩu hiện tại) được gắn vào đúng field bằng `applyFieldErrors`; form có thay đổi chưa lưu dùng `useUnsavedChanges` để cảnh báo khi rời trang.

### Xử lý lỗi

| Tình huống               | Cách xử lý                                                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Lỗi API                  | Mọi lỗi từ tầng API được chuẩn hoá thành `ApiError`                                                                         |
| Thông báo cho người dùng | `useApiErrorMessage()`: dùng thông điệp kèm lỗi nếu có, nếu không thì câu đã dịch theo mã lỗi; hiển thị bằng toast `sonner` |
| Danh sách lỗi hoặc rỗng  | `DataTable` và các khối trạng thái loading, rỗng, lỗi (có nút thử lại) trong `@/shared/ui/feedback`                         |
| Lỗi khi render trang     | `src/app/[locale]/error.tsx` (trang 500 có nút thử lại và mã lỗi `digest`)                                                  |
| Lỗi ở layout gốc         | `src/app/global-error.tsx` (song ngữ, không phụ thuộc provider)                                                             |
| Không tìm thấy           | `not-found.tsx` (404 theo ngôn ngữ)                                                                                         |
| Chưa đăng nhập           | `proxy.ts` chuyển về trang đăng nhập, giữ `callbackUrl`                                                                     |

### Logging

Chưa tích hợp dịch vụ theo dõi lỗi. Hiện chỉ có `console.error` trong trang lỗi 500 (đã chừa chỗ để gắn Sentry hoặc tương tự). Không log token hay dữ liệu cá nhân.

## 13. Đa ngôn ngữ

- next-intl 4, `localePrefix: "as-needed"`: `vi` mặc định không tiền tố, `en` dùng `/en`. Lần đầu vào trang, khách được chuyển theo ngôn ngữ trình duyệt ([ADR 0009](docs/decisions/0009-locale-routing.md)).
- Mọi chuỗi hiển thị nằm trong `src/locales/vi.json` và `en.json`, mỗi feature một namespace. Hai file phải cùng bộ khoá và cùng tham số ICU; khoá không chứa dấu chấm. Không viết chuỗi cứng trong component.
- Khoá thiếu báo lỗi `MISSING_MESSAGE` trong log server.
- Metadata có `alternates` theo ngôn ngữ (`localizedAlternates`); sitemap liệt kê cả hai ngôn ngữ.
- Ngày hiển thị `dd/MM/yyyy`, múi giờ `Asia/Ho_Chi_Minh`, tiền VND: dùng `formatDate`, `formatDateTime`, `formatCurrency` trong `@/shared/utils/format`.

## 14. Giao diện và design system

- **Nền tảng:** shadcn/ui (style `radix-nova`, cấu hình trong `components.json`) trên Radix UI, Tailwind CSS 4. Thêm component shadcn mới bằng `pnpm dlx shadcn@latest add <name>`; file được tạo trong `src/shared/ui`.
- **Token màu** khai báo trong `src/app/globals.css` (màu chính `--primary`). Font Be Vietnam Pro được `next/font` tự host lúc build, trình duyệt không gọi tới Google. Không tự đặt mã màu trong component.
- **Bộ component theo prototype Ovenote** trong `src/shared/ui`: `Section`, `PageHeader`, `MediaCard`, `ListRow`, `Panel`, `Price`, `SeatAvailability`, `QuantityStepper`, `Chip`, `Timeline`, `StatusSteps`, `Callout`, `FactGrid`… Bảng "cần gì dùng gì" nằm trong `src/shared/AGENTS.md`; xem trực quan ở `/ui-kit`.
- **Khả năng truy cập:** trang công khai đạt WCAG AA: mọi input có label, nút có tên, không truyền nghĩa chỉ bằng màu. Viền focus đặt chung trong `globals.css`.

## 15. Dữ liệu mẫu (mockData)

Dự án không có BFF hay backend giả: hàm trong `api/` của feature đọc thẳng dữ liệu mẫu trong `src/mock-data` ([ADR 0012](docs/decisions/0012-mock-data-no-bff.md)), hoặc gọi backend từ server cho phần đã nối ([ADR 0013](docs/decisions/0013-backend-customer-api-incremental.md)). Danh sách endpoint đã nối, còn thiếu: [backend-api-mapping](docs/requirements/backend-api-mapping.md).

| File              | Nội dung                                                                 | Dùng ở                                    | Thay đổi được giữ                          |
| ----------------- | ------------------------------------------------------------------------ | ----------------------------------------- | ------------------------------------------ |
| `catalog.ts`      | Điểm đến, đơn vị lữ hành, bài viết, tour (kèm lịch khởi hành)            | `home.server.ts`, `tours.server.ts`, form | Chỉ đọc                                    |
| `bookings.ts`     | `createMockBookings()`: 23 yêu cầu đặt chỗ mẫu, ngày tính từ hôm nay     | `bookings-api.ts` (trình duyệt)           | Trong bộ nhớ trình duyệt, mất khi tải lại  |
| `users.server.ts` | Tài khoản demo, mật khẩu, mã đặt lại mật khẩu; có `import "server-only"` | next-auth, `auth-actions.ts`              | Trong bộ nhớ server, mất khi khởi động lại |

- `src/mock-data` không import gì của app; chỉ hàm trong `api/` của feature (và riêng `shared/auth` với `users.server.ts`) mới import nó. Component và page không import dữ liệu mẫu trực tiếp.
- Luồng quên mật khẩu dùng mã đặt lại cố định `mock-reset-token`: mở `/reset-password?token=mock-reset-token` để thử.
- Khi có backend: thay thân các hàm trong `api/` bằng lời gọi API thật, giữ nguyên chữ ký (`Page<T>`, `ApiError`), rồi xoá phần dữ liệu mẫu không còn dùng.

## 16. Bảo mật và tuân thủ

- **CSP có nonce:** `src/proxy.ts` tạo nonce mới cho mỗi request; `script-src 'self' 'nonce-…' 'strict-dynamic'`. `style-src` cho phép `'unsafe-inline'` vì Radix UI và Next.js đặt style inline ([ADR 0003](docs/decisions/0003-nonce-csp-dynamic-rendering.md)). Vì vậy mọi trang render động và chưa bật Cache Components.
- **Security header** trong `next.config.ts`: HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, Referrer-Policy, Permissions-Policy, COOP; tắt header `X-Powered-By`.
- **Token** chỉ nằm trong cookie httpOnly mã hoá; không dùng `localStorage`/`sessionStorage` (lint chặn).
- **Mật khẩu tài khoản mẫu** chỉ nằm ở server (`users.server.ts` có `import "server-only"`); Server Action kiểm tra lại kiểu dữ liệu đầu vào; đổi mật khẩu đọc người dùng từ phiên ở server, không tin dữ liệu client gửi lên.
- **Dữ liệu cá nhân** (Nghị định 13/2023): banner đồng ý cookie (lưu lựa chọn trong cookie `cookie_consent`), trang `/privacy`, che số điện thoại và email trong danh sách bằng `maskPhone`, `maskEmail`.
- Script bên thứ ba (analytics, chat) phải mang nonce và domain của chúng phải được thêm vào `src/shared/config/csp.ts`; chỉ tải analytics khi khách đồng ý.

## 17. Quy ước code

Quy tắc kiểm tra được bằng máy đều đã nằm trong ESLint (`eslint.config.mjs`). Gặp lỗi lint thì sửa code theo thông báo, **không** tắt rule hay thêm `eslint-disable`.

| Quy tắc                                                                       | Kiểm tra bởi |
| ----------------------------------------------------------------------------- | ------------ |
| Feature không import feature khác; `app` chỉ import feature qua `index.ts`    | ESLint       |
| Lấy dữ liệu qua hàm trong `api/` của feature, không gọi `fetch` trực tiếp     | ESLint       |
| `src/mock-data` không import gì của app                                       | ESLint       |
| Không dùng `localStorage`, `sessionStorage`                                   | ESLint       |
| Không đọc `process.env` ngoài `src/shared/config`; không dùng `NEXT_PUBLIC_*` | ESLint       |
| `Link`, `useRouter`, `redirect` lấy từ `@/shared/i18n/navigation`             | ESLint       |
| Import kiểu dùng `import { type X }`                                          | ESLint       |
| Định dạng code, thứ tự class Tailwind                                         | Prettier     |
| Chuỗi hiển thị nằm trong `src/locales`, hai file cùng khoá                    | Review       |
| Che dữ liệu cá nhân trong danh sách; định dạng ngày và tiền qua `format`      | Review       |

Các quy ước khác:

- Tên file kebab-case; feature đặt tên tiếng Anh, số nhiều (`tours`, `room-bookings`).
- File chỉ chạy ở server đặt hậu tố `.server.ts` và có `import "server-only"`.
- Prettier: tối đa 120 ký tự mỗi dòng (`.prettierrc.json`).
- Thêm feature mới theo [docs/adding-a-feature.md](docs/adding-a-feature.md) hoặc skill `/add-feature` của Claude Code.
- Muốn đổi một quyết định kiến trúc thì viết ADR mới trong `docs/decisions/`, không sửa thẳng code.

## 18. Kiểm thử

**Dự án hiện không có test tự động** (unit, integration, E2E). Chất lượng được giữ bằng:

- TypeScript strict (`pnpm typecheck`) và ESLint với quy tắc kiến trúc (`pnpm lint`);
- kiểm tra thủ công trên trình duyệt với dữ liệu mẫu, ở cả `/` và `/en`;
- đọc log server khi thử (lỗi `MISSING_MESSAGE` chỉ hiện ở đó).

Với thay đổi về đăng nhập, thử lại đăng nhập, đăng xuất, đổi mật khẩu và chặn route `/account/*`.

## 19. CI/CD và triển khai

### CI

GitHub Actions (`.github/workflows/ci.yml`) chạy cho mọi pull request và mỗi lần push lên `main`:

1. `pnpm install --frozen-lockfile`
2. `pnpm format:check`
3. `pnpm lint`
4. `pnpm typecheck`
5. `pnpm build` (dùng `NEXTAUTH_SECRET` sinh tạm, CI không cần secret)
6. `pnpm audit --audit-level high`

### Triển khai lên Vercel

Dự án triển khai trên Vercel, không có Dockerfile.

1. Import repo vào Vercel, Framework: Next.js, giữ lệnh build và output mặc định.
2. Khai báo biến môi trường trong **Project Settings → Environment Variables**:

   | Biến                           | Production                 | Preview              |
   | ------------------------------ | -------------------------- | -------------------- |
   | `APP_ENV`                      | `production`               | `staging`            |
   | `NEXTAUTH_SECRET`              | khoá ngẫu nhiên ≥ 32 ký tự | khoá ngẫu nhiên khác |
   | `NEXTAUTH_URL`                 | đặt khi có tên miền riêng  | bỏ trống             |
   | `ENABLE_EXPERIMENTAL_COREPACK` | `1`                        | `1`                  |

3. Trong **Project Settings → Build and Deployment → Node.js Version**, chọn bản ≥ 24, trùng với `.nvmrc` nếu được. Vercel không đọc `.nvmrc`.

`ENABLE_EXPERIMENTAL_COREPACK=1` để Vercel dùng đúng pnpm 12.8.1 trong `packageManager`. Ở lần deploy đầu, xem log build để chắc chắn đúng phiên bản pnpm và Node.

Backend mới nối một phần ([ADR 0013](docs/decisions/0013-backend-customer-api-incremental.md)): điểm đến và cẩm nang chỉ đọc từ backend (phải đặt `API_BASE_URL` cho mọi bản deploy), còn tour, đặt chỗ, đơn vị lữ hành, khám phá và đăng nhập vẫn chạy trên dữ liệu mẫu. Backend gọi từ server nên không cần mở CORS cho domain của app. Mật khẩu đổi trên server nằm trong bộ nhớ của từng instance serverless nên có thể bị đặt lại bất cứ lúc nào. Production (`APP_ENV=production`) không hiện gợi ý tài khoản demo nhưng tài khoản vẫn đăng nhập được: cần backend thật trước khi mở cho khách thật.

## 20. Git workflow

- Nhánh chính: `main`. Làm việc trên nhánh riêng và mở pull request; CI phải qua trước khi merge.
- Commit theo **Conventional Commits**: `<type>(<scope>): <mô tả>`, ví dụ `feat(bookings): thêm lọc theo trạng thái`, `fix(auth): giữ callbackUrl khi hết phiên`. Type hợp lệ: `feat`, `fix`, `docs`, `refactor`, `perf`, `style`, `test`, `build`, `ci`, `chore`, `revert`. Mỗi dòng body tối đa 100 ký tự.
- Hook tự động (Husky):
  - `pre-commit`: lint-staged chạy `eslint --fix` và `prettier --write` trên file thay đổi;
  - `commit-msg`: commitlint kiểm tra commit message.

## 21. Xử lý sự cố thường gặp

| Hiện tượng                                                | Nguyên nhân và cách xử lý                                                                         |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| App dừng lúc khởi động, báo lỗi biến môi trường           | Thiếu hoặc sai biến trong `.env.local`; thường là `NEXTAUTH_SECRET` ngắn hơn 32 ký tự             |
| Yêu cầu đặt chỗ vừa tạo biến mất                          | Dữ liệu đặt chỗ chỉ nằm trong bộ nhớ trình duyệt, mất khi tải lại trang (cố ý, ADR 0012)          |
| Mật khẩu vừa đổi không còn đúng                           | Mật khẩu nằm trong bộ nhớ server, về lại `Demo@12345` khi khởi động lại `pnpm dev`                |
| Trang hiện tên khoá thay vì chữ, log có `MISSING_MESSAGE` | Thiếu khoá trong `vi.json` hoặc `en.json`                                                         |
| Bị đẩy về trang đăng nhập liên tục                        | Phiên hết hạn hoặc `NEXTAUTH_SECRET` vừa đổi; xoá cookie và đăng nhập lại                         |
| `pnpm install` báo sai phiên bản Node                     | Node thấp hơn 24; dùng bản trong `.nvmrc`                                                         |
| Lint báo lỗi import giữa các feature                      | Chuyển phần dùng chung xuống `src/shared` ([ADR 0008](docs/decisions/0008-feature-boundaries.md)) |

## 22. Tài liệu liên quan

- Tra [yêu cầu hệ thống Unou theo mã](docs/requirements/unou-system-features.md) và [đối chiếu với triển khai FE](docs/requirements/fe-coverage.md) khi lập kế hoạch, test hoặc review.
- [`docs/adding-a-feature.md`](docs/adding-a-feature.md): các bước thêm một feature.
- [`docs/decisions/`](docs/decisions/README.md): 12 quyết định kiến trúc (ADR) và lý do. Đọc ADR liên quan trước khi "sửa" những chỗ trông như sai.
- `AGENTS.md` (ở gốc và trong từng vùng của `src/`): quy tắc ngắn gọn cho người và AI coding agent. Mỗi `CLAUDE.md` chỉ chứa `@AGENTS.md`; sửa `AGENTS.md`, không sửa `CLAUDE.md`. Phần đầu `AGENTS.md` ở gốc do `next dev` tự ghi, đừng sửa tay.
- `.claude/skills/add-feature/`: skill Claude Code để thêm feature theo mẫu.
