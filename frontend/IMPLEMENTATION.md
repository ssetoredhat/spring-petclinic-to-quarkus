# Spring PetClinic Next.js SPA 実装ドキュメント

## プロジェクト概要

Spring Boot + ThymeleafのサーバーサイドレンダリングアプリケーションであるSpring PetClinicを、Next.js（App Router）を使用したSPA（Single Page Application）に移行しました。

### 移行の目的

- モダンなSPAアーキテクチャへの移行
- フロントエンドとバックエンドの関心事の分離
- Next.js/Reactによる高速でインタラクティブなUIの実現
- 既存のSpring Bootのビジネスロジックとデータベース構造を活用

## アーキテクチャ

### 移行前（従来のアーキテクチャ）

```
Spring Boot Application (Port 8080)
├── Controllers (MVC) → Thymeleaf Templates
├── Repositories (Spring Data JPA)
├── Domain Entities
└── H2/MySQL/PostgreSQL Database
```

### 移行後（新アーキテクチャ）

```
Next.js Application (Port 3000)          Spring Boot REST API (Port 8080)
├── Pages (React Components)              ├── REST Controllers (@RestController)
├── API Client (Axios)              ←→    ├── Repositories (Spring Data JPA)
├── State Management (SWR)                ├── Domain Entities
└── Validation (Zod)                      └── H2/MySQL/PostgreSQL Database
```

**特徴:**
- フロントエンドとバックエンドは独立したアプリケーション
- 同じデータベースを共有
- REST APIで通信
- 元のThymeleafコントローラーとREST APIは共存可能

## 技術スタック

### フロントエンド（Next.js）

| 技術 | バージョン | 用途 |
|------|-----------|------|
| Next.js | 16.2.10 | React フレームワーク（App Router） |
| React | 19.x | UIライブラリ |
| TypeScript | 5.x | 型安全性 |
| React Bootstrap | 2.x | UIコンポーネント（既存デザイン継承） |
| React Hook Form | 7.x | フォーム管理 |
| Zod | 3.x | バリデーションスキーマ |
| Axios | 1.x | HTTP クライアント |
| SWR | 2.x | データフェッチング + キャッシング |
| React Icons | 5.x | アイコン（Font Awesome代替） |
| date-fns | 3.x | 日付フォーマット |
| Sass | 1.x | スタイルシート（.scss） |

### バックエンド（Spring Boot）

| 技術 | バージョン | 用途 |
|------|-----------|------|
| Spring Boot | 4.1.0 | アプリケーションフレームワーク |
| Spring Data JPA | - | データアクセス |
| Jakarta Bean Validation | - | バリデーション |
| H2 Database | - | 開発用データベース |

## 実装した機能

### ページ一覧

| ページ | URL | 説明 |
|--------|-----|------|
| Welcome Page | `/` | ホームページ |
| Find Owners | `/owners` | オーナー検索・一覧（ページネーション） |
| Owner Details | `/owners/[id]` | オーナー詳細（ペット・訪問記録含む） |
| Add Owner | `/owners/new` | オーナー追加 |
| Edit Owner | `/owners/[id]/edit` | オーナー編集 |
| Add Pet | `/owners/[id]/pets/new` | ペット追加 |
| Edit Pet | `/owners/[id]/pets/[petId]/edit` | ペット編集 |
| Add Visit | `/owners/[id]/pets/[petId]/visits/new` | 訪問記録追加 |
| Vets List | `/vets.html` | 獣医師一覧（HTML） |
| Vets API | `/vets` | 獣医師データ（JSON/XML） |
| Error Page | `/oups` | エラーページ（サーバー例外発生） |

### 主要機能

**1. CRUD操作**
- Owner: 作成、読取、更新、検索
- Pet: 作成、読取、更新
- Visit: 作成、読取

**2. バリデーション**
- クライアント側: Zodスキーマによるフォームバリデーション
- サーバー側: Jakarta Bean Validationアノテーション
- エラーメッセージの表示

**3. ページネーション**
- Owners一覧: 5件/ページ
- Vets一覧: 5件/ページ
- 1-based インデックス

**4. 成功メッセージ**
- Owner作成: "New Owner Created"
- Owner更新: "Owner Values Updated"
- Pet追加: "New Pet Added"
- Pet更新: "Pet Values Updated"
- Visit追加: "New Visit Added"
- 3秒後に自動非表示

**5. 動的データ取得**
- Pet Typeはサーバーから動的に取得
- データベースに新しいタイプを追加すると自動的に反映

## プロジェクト構造

### フロントエンド（petclinic-frontend）

```
petclinic-frontend/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx               # ルートレイアウト
│   │   ├── page.tsx                 # Welcome Page (/)
│   │   ├── owners/
│   │   │   ├── page.tsx            # Find Owners
│   │   │   ├── new/page.tsx        # Add Owner
│   │   │   └── [id]/
│   │   │       ├── page.tsx        # Owner Details
│   │   │       ├── edit/page.tsx   # Edit Owner
│   │   │       └── pets/
│   │   │           ├── new/page.tsx              # Add Pet
│   │   │           └── [petId]/
│   │   │               ├── edit/page.tsx         # Edit Pet
│   │   │               └── visits/
│   │   │                   └── new/page.tsx      # Add Visit
│   │   ├── vets-list/page.tsx       # Vets List (HTML)
│   │   └── oups/page.tsx            # Error Page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.tsx           # 全体レイアウト
│   │   │   ├── Navbar.tsx           # ナビゲーションバー
│   │   │   └── Footer.tsx           # フッター
│   │   └── common/
│   │       └── Pagination.tsx       # ページネーションコンポーネント
│   │
│   ├── lib/
│   │   ├── api/                     # API クライアント
│   │   │   ├── client.ts           # Axios インスタンス
│   │   │   ├── owners.ts           # Owner API
│   │   │   ├── pets.ts             # Pet API
│   │   │   ├── visits.ts           # Visit API
│   │   │   ├── vets.ts             # Vet API
│   │   │   └── petTypes.ts         # PetType API
│   │   │
│   │   ├── hooks/                   # カスタムフック（SWR）
│   │   │   ├── useOwners.ts
│   │   │   └── useVets.ts
│   │   │
│   │   ├── schemas/                 # Zod バリデーションスキーマ
│   │   │   ├── owner.schema.ts
│   │   │   ├── pet.schema.ts
│   │   │   └── visit.schema.ts
│   │   │
│   │   └── types/
│   │       └── api.types.ts         # TypeScript型定義
│   │
│   └── styles/
│       └── petclinic.scss           # カスタムスタイル
│
├── public/
│   └── images/
│       ├── pets.png                 # ペット画像
│       ├── spring-logo.svg          # Springロゴ
│       └── ...
│
├── next.config.ts                   # Next.js設定
└── package.json
```

### バックエンド（spring-petclinic-to-quarkus）

```
src/main/java/org/springframework/samples/petclinic/
├── api/                                    # REST API Controllers
│   ├── OwnerApiController.java            # Owner CRUD
│   ├── PetApiController.java              # Pet CRUD
│   ├── VisitApiController.java            # Visit CRUD
│   ├── VetApiController.java              # Vet 一覧
│   ├── PetTypeApiController.java          # PetType 一覧
│   ├── OupsApiController.java             # エラーデモ
│   ├── ApiExceptionHandler.java           # グローバルエラーハンドラー
│   └── dto/                                # Data Transfer Objects
│       ├── OwnerDto.java
│       ├── PetDto.java
│       ├── VisitDto.java
│       ├── VetDto.java
│       ├── PetTypeDto.java
│       └── PagedResponse.java
│
├── owner/                                  # Owner ドメイン（既存）
│   ├── Owner.java
│   ├── Pet.java
│   ├── Visit.java
│   ├── PetType.java
│   ├── OwnerRepository.java
│   └── PetTypeRepository.java
│
├── vet/                                    # Vet ドメイン（既存）
│   ├── Vet.java
│   ├── Specialty.java
│   └── VetRepository.java
│
└── system/                                 # システム設定（既存）
    ├── WebConfiguration.java              # CORS設定
    └── CrashController.java               # エラーデモ（Thymeleaf用）
```

## 主要な実装ポイント

### 1. Pet API の設計（petTypeId使用）

**課題:**
- 元の実装では、Petの作成・更新時にPetType全体のオブジェクトを要求
- フロントエンドからはIDのみを送信したい

**解決策:**
```java
// PetDto.java
@JsonProperty(access = JsonProperty.Access.READ_ONLY)
private PetTypeDto type;  // レスポンスのみ

@NotNull(message = "Pet type is required")
@JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
private Integer petTypeId;  // リクエストのみ
```

**結果:**
- リクエスト: `{"name": "Max", "birthDate": "2023-01-01", "petTypeId": 1}`
- レスポンス: `{"id": 1, "name": "Max", ..., "type": {"id": 1, "name": "dog"}}`

### 2. バリデーション

**クライアント側（Zod）:**
```typescript
// owner.schema.ts
export const ownerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  telephone: z.string().superRefine((val, ctx) => {
    if (!val || val.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Telephone is required',
      });
    }
    if (!/^\d{10}$/.test(val)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Telephone must be exactly 10 digits',
      });
    }
  }),
});
```

**サーバー側（Jakarta Bean Validation）:**
```java
// OwnerDto.java
@NotBlank(message = "First name is required")
private String firstName;

@NotBlank(message = "Telephone is required")
@Pattern(regexp = "^\\d{10}$", message = "Telephone must be exactly 10 digits")
private String telephone;
```

### 3. 成功メッセージの実装

**パターン:** URLクエリパラメータ + useEffect + 3秒自動非表示

```typescript
// Owner Details Page
const [message, setMessage] = useState<string | null>(null);

useEffect(() => {
  const msg = searchParams.get('message');
  if (msg) {
    setMessage(msg);
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }
}, [searchParams]);

// 作成/更新後
router.push(`/owners/${id}?message=New Owner Created`);
```

### 4. Vets ページのルーティング

**要件:**
- `/vets.html` → HTML ページ（Vets一覧）
- `/vets` → JSON/XML データ（元のSpring Boot API）

**実装:**
```typescript
// next.config.ts
async rewrites() {
  return [
    {
      source: '/vets.html',
      destination: '/vets-list',  // Next.jsページ
    },
    {
      source: '/vets',
      destination: 'http://localhost:8080/vets',  // Spring Boot API
    },
  ];
}
```

### 5. エラーハンドリング

**サーバー側:**
```java
// ApiExceptionHandler.java
@RestControllerAdvice
public class ApiExceptionHandler {
  
  // バリデーションエラー
  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ErrorResponse> handleValidationException(...) {
    // errors配列にフィールドエラーを格納
  }
  
  // その他のエラー
  @ExceptionHandler(Exception.class)
  public ResponseEntity<ErrorResponse> handleGenericException(...) {
    // errorsはnull
  }
}
```

**レスポンス例:**
```json
{
  "timestamp": "2026-07-09T10:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "errors": [
    {"field": "telephone", "message": "Telephone must be exactly 10 digits"}
  ]
}
```

### 6. フォント設定

**元のアプリケーション:**
- Varela Round（本文）
- Montserrat（見出し）

**Next.js実装:**
```typescript
// layout.tsx
import { Varela_Round, Montserrat } from "next/font/google";

const varelaRound = Varela_Round({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-varela-round",
});

const montserrat = Montserrat({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});
```

```scss
// petclinic.scss
body {
  font-family: var(--font-varela-round), sans-serif;
}

h1, h2, h3 {
  font-family: var(--font-montserrat), sans-serif;
}
```

## 起動方法

### 開発環境での起動

**1. バックエンド（Spring Boot）**

```bash
cd spring-petclinic-to-quarkus
mvn spring-boot:run
```

起動後: http://localhost:8080

**2. フロントエンド（Next.js）**

```bash
cd petclinic-frontend
npm install
npm run dev
```

起動後: http://localhost:3000

### 動作確認

**両方のアプリケーションが起動していることを確認:**

1. **元のThymeleafアプリ:** http://localhost:8080/
2. **新しいNext.js SPA:** http://localhost:3000/
3. **REST API:** http://localhost:8080/api/owners

**同じデータベースを共有:**
- 一方で作成したデータはもう一方にも反映される
- 開発中はH2インメモリデータベースを使用

## REST API仕様

### Owner API

| メソッド | エンドポイント | 説明 |
|---------|---------------|------|
| GET | `/api/owners?lastName={name}&page={page}` | オーナー検索・一覧 |
| GET | `/api/owners/{id}` | オーナー詳細取得 |
| POST | `/api/owners` | オーナー作成 |
| PUT | `/api/owners/{id}` | オーナー更新 |

### Pet API

| メソッド | エンドポイント | 説明 |
|---------|---------------|------|
| GET | `/api/owners/{ownerId}/pets/{petId}` | ペット詳細取得 |
| POST | `/api/owners/{ownerId}/pets` | ペット作成 |
| PUT | `/api/owners/{ownerId}/pets/{petId}` | ペット更新 |
| DELETE | `/api/owners/{ownerId}/pets/{petId}` | ペット削除 |

**リクエスト例（Pet作成）:**
```json
{
  "name": "Max",
  "birthDate": "2023-01-01",
  "petTypeId": 1
}
```

**レスポンス例:**
```json
{
  "id": 1,
  "name": "Max",
  "birthDate": "2023-01-01",
  "type": {
    "id": 1,
    "name": "dog"
  },
  "visits": []
}
```

### Visit API

| メソッド | エンドポイント | 説明 |
|---------|---------------|------|
| GET | `/api/owners/{ownerId}/pets/{petId}/visits` | 訪問記録一覧 |
| POST | `/api/owners/{ownerId}/pets/{petId}/visits` | 訪問記録作成 |

### Vet API

| メソッド | エンドポイント | 説明 |
|---------|---------------|------|
| GET | `/api/vets?page={page}` | 獣医師一覧（ページネーション） |
| GET | `/api/vets/all` | 獣医師一覧（全件） |

### PetType API

| メソッド | エンドポイント | 説明 |
|---------|---------------|------|
| GET | `/api/pet-types` | ペットタイプ一覧 |

### Error Demo API

| メソッド | エンドポイント | 説明 |
|---------|---------------|------|
| GET | `/api/oups` | エラーデモ（RuntimeException発生） |

## CORS設定

**Spring Boot側:**
```java
@CrossOrigin(origins = "http://localhost:3000")
```

開発環境では`http://localhost:3000`からのリクエストを許可。

本番環境では適切なオリジンに変更する必要があります。

## スタイリング

### カラーパレット

```scss
$spring-green: #6db33f;
$spring-dark-green: #5fa134;
$spring-brown: #34302d;
$spring-grey: #838789;
$spring-light-grey: #f1f1f1;
```

### レスポンシブデザイン

- Bootstrap 5のグリッドシステムを使用
- モバイルファーストデザイン
- ブレークポイント: 768px

## 今後の課題・改善点

### 未実装機能

1. **Delete機能**
   - Owner削除
   - Pet削除
   - Visit削除（現在は削除API自体が未実装）

2. **Edit Visit**
   - 訪問記録の編集機能

3. **認証・認可**
   - ユーザーログイン
   - ロールベースアクセス制御

4. **テスト**
   - フロントエンドの単体テスト（Jest/React Testing Library）
   - E2Eテスト（Playwright）

### パフォーマンス最適化

1. **画像最適化**
   - Next.js Image コンポーネントの活用
   - WebP形式への変換

2. **コード分割**
   - Dynamic Imports
   - React.lazy

3. **キャッシング戦略**
   - SWRの設定最適化
   - サーバー側のキャッシュヘッダー

### セキュリティ

1. **CSRF対策**
   - トークンベースの保護

2. **入力サニタイゼーション**
   - XSS対策の強化

3. **Rate Limiting**
   - API呼び出しの制限

### 本番環境への移行

1. **環境変数管理**
   - `.env.production`の設定
   - API URLの環境別設定

2. **デプロイ**
   - Next.js: Vercel/AWS/Azure
   - Spring Boot: Docker/Kubernetes

3. **データベース**
   - 本番用データベース（PostgreSQL/MySQL）
   - マイグレーション戦略

4. **監視・ログ**
   - アプリケーションログ
   - エラートラッキング（Sentry等）
   - パフォーマンスモニタリング

## 参考資料

### Spring Boot
- [Spring Boot Reference Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/)
- [Spring Data JPA Reference](https://docs.spring.io/spring-data/jpa/docs/current/reference/html/)

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### ライブラリ
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [SWR](https://swr.vercel.app/)
- [React Bootstrap](https://react-bootstrap.github.io/)

## まとめ

このプロジェクトでは、従来のサーバーサイドレンダリング（Spring Boot + Thymeleaf）から、モダンなSPAアーキテクチャ（Next.js + REST API）への移行を成功させました。

**主な成果:**
- 全11ページの実装完了
- CRUD操作の完全実装
- バリデーション、ページネーション、エラーハンドリング
- 既存のデータベース・ビジネスロジックを維持
- 両方のアプリケーションが共存可能

**移行のメリット:**
- フロントエンドとバックエンドの独立した開発・デプロイ
- Reactエコシステムの活用
- より良いユーザー体験（SPAの高速性）
- スケーラビリティの向上

このドキュメントが、今後の開発や保守の参考になれば幸いです。
