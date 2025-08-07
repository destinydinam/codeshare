# CodeShare

A simple, fast, and secure code sharing platform. Share your code snippets and files instantly with a permanent URL.

## Features

- **No Accounts Required**: Just upload and share
- **Universal Access**: Works with any text editor or IDE
- **CLI-Friendly**: Use curl to upload and download files
- **Permanent Storage**: No expiration, no cleanup required
- **Private Files**: Optional access codes for sensitive code
- **Syntax Highlighting**: Automatic language detection and highlighting
- **File Type Support**: Supports all major programming languages

## Tech Stack

- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Backend**: PostgreSQL with Drizzle ORM, Oslo for auth
- **File Storage**: Direct database storage
- **CLI Access**: curl for universal file operations

## Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database

### Installation

1. Clone the repository:

```bash
git clone https://github.com/destinydinam/codeshare.git
cd codeshare
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp env.example .env
```

Edit `.env` with your database URL:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/codeshare"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. Set up the database:

```bash
pnpm db:push
```

5. Start the development server:

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## API Reference

### Upload File

```bash
POST /api/upload
```

**Form Data:**

- `file` (optional): File to upload
- `content` (optional): Direct content
- `filename` (required if content): Filename for content
- `accessCode` (optional): Access code to make file private

### Download File

```bash
GET /api/files/[id]/download
POST /api/files/[id]/download
```

### View File

```bash
GET /api/files/[id]?accessCode=code
```

### Delete File

```bash
DELETE /api/files/[id]
```

### Curl Download

```bash
POST /api/files/[id]/curl
```

## Usage Examples

### Upload a file via curl

```bash
curl -X POST $APP_URL/api/upload \
  -F "file=@example.js"
```

### Upload content directly

```bash
curl -X POST $APP_URL/api/upload \
  -F "content=console.log('Hello World')" \
  -F "filename=hello.js"
```

### Upload private file

```bash
curl -X POST $APP_URL/api/upload \
  -F "file=@example.js" \
  -F "accessCode=secret123"
```

### Upload private content

```bash
curl -X POST $APP_URL/api/upload \
  -F "content=console.log('Hello World')" \
  -F "filename=hello.js" \
  -F "accessCode=secret123"
```

### Download a file

```bash
curl -X GET $APP_URL/api/files/[file-id]/download
```

### Download private file

```bash
curl -X POST $APP_URL/api/files/[file-id]/download \
  -F "accessCode=secret123"
```

### Download to specific path

```bash
curl -X GET $APP_URL/api/files/[file-id]/download -o "/path/to/folder/filename.js"
```

## File Types Supported

CodeShare supports a wide range of file types:

- **JavaScript/TypeScript**: `.js`, `.jsx`, `.ts`, `.tsx`
- **Python**: `.py`, `.pyw`, `.pyi`
- **Java**: `.java`
- **C/C++**: `.c`, `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp`
- **C#**: `.cs`
- **Go**: `.go`
- **Rust**: `.rs`
- **PHP**: `.php`
- **Ruby**: `.rb`
- **Swift**: `.swift`
- **Kotlin**: `.kt`, `.kts`
- **Scala**: `.scala`, `.sc`
- **HTML/CSS**: `.html`, `.css`, `.scss`, `.sass`, `.less`
- **Markup**: `.xml`, `.json`, `.yaml`, `.yml`, `.toml`
- **Shell**: `.sh`, `.bash`, `.zsh`, `.fish`, `.ps1`
- **SQL**: `.sql`
- **R**: `.r`
- **MATLAB**: `.m`
- **Lua**: `.lua`
- **Perl**: `.pl`, `.pm`
- **Haskell**: `.hs`, `.lhs`
- **Erlang**: `.erl`, `.hrl`
- **Elixir**: `.ex`, `.exs`
- **Clojure**: `.clj`, `.cljs`
- **F#**: `.fs`, `.fsx`
- **Dart**: `.dart`
- **Assembly**: `.asm`, `.s`
- **Documentation**: `.md`, `.txt`, `.log`

## Development

### Database

```bash
# Generate migration
pnpm db:generate

# Push schema changes
pnpm db:push

# Open database studio
pnpm db:studio
```

### Code Quality

```bash
# Lint code
pnpm lint

# Type check
pnpm build
```

## Deployment

### Vercel

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Railway

1. Connect your GitHub repository to Railway
2. Add PostgreSQL service
3. Set environment variables
4. Deploy automatically

### Self-Hosted

1. Set up PostgreSQL database
2. Configure environment variables
3. Build and run with Docker or directly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) for details.

## Author

Built with ❤️ by [Destiny Dinam](https://x.com/destinydinam)

- **X**: [@destinydinam](https://x.com/destinydinam)
- **GitHub**: [@destinydinam](https://github.com/destinydinam)
