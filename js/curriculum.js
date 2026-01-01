// N8n Master Academy - Enhanced Curriculum with Technical Foundations
// 40 Progressive Projects covering all essential skills

const curriculum = {
  levels: {
    beginner: {
      id: 'beginner',
      name: 'Beginner',
      description: 'Master the fundamentals of n8n automation',
      icon: '🌱',
      projects: [
        {
          id: 'B1',
          title: 'Your First Workflow: Manual Trigger & Set Node',
          duration: '20 mins',
          prerequisites: [],
          description: 'Learn the basics of n8n interface, manual triggers, and the Set node for data manipulation.',
          useCase: 'Understanding the foundation of all n8n workflows',
          concepts: [
            'N8n interface navigation',
            'Workflow canvas basics',
            'Manual trigger node',
            'Set node for data transformation',
            'Execution panel',
            'Data flow visualization'
          ],
          technicalDeepDive: {
            title: 'Understanding N8n Data Structure',
            topics: [
              'Item-based processing model',
              'JSON data format in n8n',
              'Node input/output structure',
              'The $json variable',
              'Viewing execution data'
            ]
          },
          tutorial: [
            'Open your n8n instance and create a new workflow',
            'Add a Manual Trigger node - this allows you to test your workflow manually',
            'Click the + button to add a Set node',
            'In the Set node, add a field: name="message", value="Hello N8n!"',
            'Add another field: name="timestamp", value={{new Date().toISOString()}}',
            'Click "Execute Node" on the Set node to see the output',
            'Examine the JSON output in the right panel',
            'Click "Execute Workflow" to run the entire workflow',
            'Save your workflow with a meaningful name'
          ],
          tips: [
            'Always name your workflows descriptively',
            'Use the execution panel to debug data flow',
            'The Set node is your friend for data transformation'
          ]
        },
        {
          id: 'B2',
          title: 'HTTP Requests Fundamentals: Your First API Call',
          duration: '30 mins',
          prerequisites: ['B1'],
          description: 'Master HTTP requests and understand REST API basics with GET requests.',
          useCase: 'Fetching data from external services - the foundation of automation',
          concepts: [
            'HTTP Request node',
            'GET requests',
            'REST API principles',
            'HTTP headers',
            'Query parameters',
            'API responses',
            'Status codes (200, 404, 500)'
          ],
          technicalDeepDive: {
            title: 'REST APIs & HTTP Methods',
            topics: [
              'What is REST and why it matters',
              'Understanding HTTP methods: GET (retrieve), POST (create), PUT (update), DELETE (remove)',
              'URL structure: protocol://domain/path?query=params',
              'Common HTTP headers: Content-Type, Authorization, Accept',
              'HTTP status codes: 2xx success, 4xx client errors, 5xx server errors',
              'Request anatomy: URL, method, headers, body',
              'Response anatomy: status code, headers, body'
            ]
          },
          tutorial: [
            'Create a new workflow with Manual Trigger',
            'Add an HTTP Request node',
            'Set Method to GET',
            'Set URL to: https://jsonplaceholder.typicode.com/posts/1',
            'Execute the node and examine the response',
            'Notice the status code (200 = success)',
            'Add a Set node to extract specific fields: title, body, userId',
            'Try changing the URL to /posts/999 to see a 404 error',
            'Add another HTTP Request to get user info: https://jsonplaceholder.typicode.com/users/1',
            'Examine both responses and understand the data structure'
          ],
          tips: [
            'Always check status codes to handle errors',
            'Use JSONPlaceholder for API practice',
            'Read API documentation carefully'
          ]
        },
        {
          id: 'B3',
          title: 'API Authentication: API Keys & Headers',
          duration: '30 mins',
          prerequisites: ['B2'],
          description: 'Learn how to authenticate API requests using API keys in headers and query parameters.',
          useCase: 'Accessing protected APIs - essential for real-world integrations',
          concepts: [
            'API authentication methods',
            'API keys',
            'Custom headers',
            'Query parameter authentication',
            'Bearer tokens',
            'Authentication best practices'
          ],
          technicalDeepDive: {
            title: 'Authentication Methods Deep Dive',
            topics: [
              'API Key authentication: Simple but less secure, passed in headers or query params',
              'Bearer Token authentication: More secure, used with OAuth',
              'Basic Authentication: Username/password encoded in Base64',
              'Header-based auth: Authorization: Bearer TOKEN or X-API-Key: KEY',
              'Query parameter auth: ?api_key=YOUR_KEY (less secure, visible in URLs)',
              'When to use which method',
              'Storing credentials securely in n8n'
            ]
          },
          tutorial: [
            'Create a new workflow with Manual Trigger',
            'Add HTTP Request node for an API that requires authentication',
            'Example: OpenWeatherMap API - https://api.openweathermap.org/data/2.5/weather',
            'Method 1 - Query Parameter: Add ?q=London&appid=YOUR_API_KEY to URL',
            'Method 2 - Header: Set Header name="X-API-Key", value="YOUR_API_KEY"',
            'Method 3 - Bearer Token: Set Header name="Authorization", value="Bearer YOUR_TOKEN"',
            'Test with a public API (get free API key from OpenWeatherMap or similar)',
            'Add error handling for 401 (Unauthorized) responses',
            'Store API keys in n8n credentials (Settings → Credentials)',
            'Reference credentials in HTTP Request node instead of hardcoding'
          ],
          tips: [
            'Never hardcode API keys in workflows',
            'Use n8n credentials manager',
            'Test authentication separately before building complex workflows'
          ]
        },
        {
          id: 'B4',
          title: 'JavaScript Expressions in N8n',
          duration: '35 mins',
          prerequisites: ['B1'],
          description: 'Master n8n expression syntax and JavaScript for data transformation.',
          useCase: 'Dynamic data manipulation and conditional logic in workflows',
          concepts: [
            'N8n expression syntax {{  }}',
            'Accessing $json data',
            '$node() function',
            'JavaScript in expressions',
            'String manipulation',
            'Date operations',
            'Mathematical operations',
            'Conditional logic'
          ],
          technicalDeepDive: {
            title: 'N8n Expression System',
            topics: [
              '$json: Current item data',
              '$node["NodeName"].json: Access specific node output',
              '$workflow: Workflow metadata',
              '$execution: Execution context',
              '$now: Current timestamp',
              '$today: Today\'s date',
              'JavaScript methods available: String, Array, Object, Date, Math',
              'Chaining operations: {{$json["email"].toLowerCase().trim()}}',
              'Ternary operators for conditions: {{$json["status"] === "active" ? "Yes" : "No"}}'
            ]
          },
          tutorial: [
            'Create workflow with Manual Trigger and Set node with sample data',
            'Add Set node fields with sample data: firstName="John", lastName="Doe", email="JOHN@EXAMPLE.COM"',
            'Add another Set node to practice expressions',
            'Full Name: {{$json["firstName"]}} {{$json["lastName"]}}',
            'Email Lowercase: {{$json["email"].toLowerCase()}}',
            'Current Date: {{$now.toISO()}}',
            'Days Until Year End: {{Math.ceil((new Date(new Date().getFullYear(), 11, 31) - $now) / (1000 * 60 * 60 * 24))}}',
            'Conditional Status: {{$json["age"] >= 18 ? "Adult" : "Minor"}}',
            'String Length: {{$json["firstName"].length}}',
            'Uppercase First Letter: {{$json["firstName"].charAt(0).toUpperCase() + $json["firstName"].slice(1)}}',
            'Add Function node for complex logic',
            'Practice accessing previous node data: {{$node["Set"].json["fieldName"]}}'
          ],
          tips: [
            'Use expression editor (Ctrl+Space) for autocomplete',
            'Test expressions with Execute Node',
            'Console.log() in Function nodes for debugging'
          ]
        },
        {
          id: 'B5',
          title: 'Working with Arrays: Map, Filter, Reduce',
          duration: '40 mins',
          prerequisites: ['B4'],
          description: 'Master array operations for processing multiple items in workflows.',
          useCase: 'Processing lists of data - customers, products, orders',
          concepts: [
            'Array methods in expressions',
            'map() for transforming arrays',
            'filter() for selecting items',
            'reduce() for aggregating data',
            'forEach() for iteration',
            'Array destructuring',
            'Spread operator'
          ],
          technicalDeepDive: {
            title: 'Array Operations Mastery',
            topics: [
              'map(): Transform each item - [1,2,3].map(x => x * 2) → [2,4,6]',
              'filter(): Select items matching condition - [1,2,3].filter(x => x > 1) → [2,3]',
              'reduce(): Aggregate to single value - [1,2,3].reduce((sum, x) => sum + x, 0) → 6',
              'find(): Get first matching item',
              'some(): Check if any item matches',
              'every(): Check if all items match',
              'sort(): Order items',
              'Chaining methods: .filter().map().reduce()',
              'Working with item lists in n8n'
            ]
          },
          tutorial: [
            'Create workflow with HTTP Request to https://jsonplaceholder.typicode.com/users',
            'This returns an array of 10 users',
            'Add Function node to practice array operations',
            'Map example: const names = items.map(item => item.json.name); return items;',
            'Filter example: const activeUsers = items.filter(item => item.json.email.includes("@"));',
            'Reduce example: const totalPosts = items.reduce((sum, item) => sum + item.json.id, 0);',
            'Find example: const specificUser = items.find(item => item.json.username === "Bret");',
            'Sort example: items.sort((a, b) => a.json.name.localeCompare(b.json.name));',
            'Combine operations: items.filter(item => item.json.id > 5).map(item => ({name: item.json.name, email: item.json.email}))',
            'Add Set node to extract array data into separate items',
            'Use Split Out node to split array into multiple items'
          ],
          tips: [
            'Use Function node for complex array operations',
            'Test with small datasets first',
            'Remember: map returns same number of items, filter returns fewer'
          ]
        },
        {
          id: 'B6',
          title: 'JSON Data Manipulation: Parse, Stringify, Access',
          duration: '35 mins',
          prerequisites: ['B4'],
          description: 'Master working with JSON data structures - the language of APIs.',
          useCase: 'Transforming data between services with different formats',
          concepts: [
            'JSON structure',
            'Nested object access',
            'JSON.parse() and JSON.stringify()',
            'Dot notation vs bracket notation',
            'Optional chaining',
            'Handling null/undefined'
          ],
          technicalDeepDive: {
            title: 'JSON Deep Dive',
            topics: [
              'JSON basics: Objects {}, Arrays [], primitives',
              'Accessing nested data: obj.level1.level2.field',
              'Bracket notation for dynamic keys: obj[variableKey]',
              'Optional chaining: obj?.level1?.level2 (prevents errors)',
              'JSON.parse(): String → Object',
              'JSON.stringify(): Object → String',
              'Deep cloning: JSON.parse(JSON.stringify(obj))',
              'Handling API responses with nested data',
              'Flattening nested structures'
            ]
          },
          tutorial: [
            'Create workflow with sample nested JSON data',
            'Add Set node with complex data: {"user": {"profile": {"name": "John", "address": {"city": "NYC"}}}}',
            'Add Function node to practice JSON operations',
            'Access nested data: const city = $json.user.profile.address.city;',
            'Safe access with optional chaining: const city = $json.user?.profile?.address?.city ?? "Unknown";',
            'Convert object to string: const jsonString = JSON.stringify($json);',
            'Parse string back: const obj = JSON.parse(jsonString);',
            'Extract all values at a specific level',
            'Flatten nested structure',
            'Merge multiple JSON objects',
            'Handle missing fields gracefully',
            'Practice with real API response (GitHub, OpenWeather)'
          ],
          tips: [
            'Use optional chaining to prevent "cannot read property" errors',
            'Test JSON paths with sample data first',
            'Use JSON validators online for complex structures'
          ]
        },
        {
          id: 'B7',
          title: 'Webhooks: Receiving Data from External Services',
          duration: '30 mins',
          prerequisites: ['B2'],
          description: 'Learn to receive real-time data via webhooks - the trigger for event-driven automation.',
          useCase: 'React to events: form submissions, payments, notifications',
          concepts: [
            'Webhook trigger node',
            'Webhook URLs',
            'POST data handling',
            'Query parameters',
            'Headers in webhooks',
            'Webhook authentication',
            'Testing webhooks'
          ],
          technicalDeepDive: {
            title: 'Webhooks Explained',
            topics: [
              'What is a webhook: HTTP callback, event-driven HTTP push',
              'How webhooks work: Service → Your URL → N8n workflow',
              'Webhook vs polling: Real-time vs periodic checking',
              'POST vs GET webhooks',
              'Webhook payload: Usually JSON in request body',
              'Webhook signatures: HMAC verification for security',
              'Testing webhooks with Postman, curl, or online tools',
              'Production webhooks vs test webhooks in n8n',
              'Handling webhook failures and retries'
            ]
          },
          tutorial: [
            'Create new workflow',
            'Add Webhook trigger node',
            'Set HTTP Method to POST',
            'Set Path to /test-webhook',
            'Note the Production and Test webhook URLs',
            'Click "Listen for Test Event"',
            'Open Postman or use curl to send test data',
            'curl -X POST YOUR_WEBHOOK_URL -H "Content-Type: application/json" -d \'{"name":"John","email":"john@example.com"}\'',
            'See the data appear in n8n execution',
            'Add Set node to extract webhook data: {{$json["body"]["name"]}}',
            'Add IF node to validate required fields exist',
            'Send different payloads to test various scenarios',
            'Save and activate workflow for production use'
          ],
          tips: [
            'Always validate webhook data before processing',
            'Use test URLs for development',
            'Activate workflow to enable production webhooks'
          ]
        },
        {
          id: 'B8',
          title: 'Schedule Trigger: Automating Recurring Tasks',
          duration: '25 mins',
          prerequisites: ['B1'],
          description: 'Automate workflows on a schedule - hourly, daily, weekly, or custom intervals.',
          useCase: 'Regular reports, data syncs, daily summaries',
          concepts: [
            'Schedule Trigger node',
            'Cron expressions',
            'Interval-based scheduling',
            'Timezone handling',
            'Best practices for scheduled workflows'
          ],
          technicalDeepDive: {
            title: 'Scheduling & Cron Expressions',
            topics: [
              'Cron format: minute hour day month weekday',
              'Examples: "0 9 * * 1-5" = 9am weekdays, "*/15 * * * *" = every 15 minutes',
              'Interval mode: Every X hours/minutes',
              'Timezone considerations: Server time vs user time',
              'Best practices: Avoid scheduling multiple workflows at exact same time',
              'Rate limiting: Don\'t overwhelm APIs with too frequent schedules',
              'Testing scheduled workflows manually'
            ]
          },
          tutorial: [
            'Create new workflow',
            'Add Schedule Trigger node',
            'Mode 1 - Interval: Set to "Every 15 minutes"',
            'Add HTTP Request to fetch data',
            'Add Set node to process data',
            'Execute manually to test',
            'Change to Cron mode',
            'Set cron: "0 9 * * 1-5" (9am weekdays)',
            'Set timezone to your location',
            'Add Date & Time node to see execution time',
            'Practice: Create schedule for end of month: "0 23 28-31 * *"',
            'Activate workflow and monitor executions'
          ],
          tips: [
            'Test schedules manually before activating',
            'Use cron expression generators online',
            'Consider rate limits when scheduling frequent runs'
          ]
        },
        {
          id: 'B9',
          title: 'POST Requests: Sending Data to APIs',
          duration: '30 mins',
          prerequisites: ['B2', 'B3'],
          description: 'Learn to send data to external services using POST requests.',
          useCase: 'Creating records, submitting forms, triggering actions',
          concepts: [
            'POST vs GET',
            'Request body',
            'Content-Type headers',
            'JSON payload',
            'Form data vs JSON',
            'Handling API responses'
          ],
          technicalDeepDive: {
            title: 'POST Requests & Request Bodies',
            topics: [
              'POST: Create new resources',
              'Request body formats: JSON, form-urlencoded, multipart/form-data',
              'Content-Type header: application/json, application/x-www-form-urlencoded',
              'JSON body structure: Matches API documentation',
              'Response codes: 201 Created, 200 OK, 400 Bad Request',
              'Difference between query params (in URL) and body (in request)',
              'When to use POST vs PUT vs PATCH'
            ]
          },
          tutorial: [
            'Create workflow with Manual Trigger',
            'Add HTTP Request node',
            'Set Method to POST',
            'Set URL to: https://jsonplaceholder.typicode.com/posts',
            'Set Body Content Type to JSON',
            'Add JSON body: {"title": "My Post", "body": "Content here", "userId": 1}',
            'Set header: Content-Type: application/json',
            'Execute and check response (201 Created)',
            'Add Set node before HTTP Request to construct body dynamically',
            'Practice with different APIs',
            'Try form-urlencoded format',
            'Handle validation errors (400 responses)'
          ],
          tips: [
            'Always set correct Content-Type',
            'Check API documentation for required fields',
            'Use Set node to build request body dynamically'
          ]
        },
        {
          id: 'B10',
          title: 'Error Handling Basics: Try-Catch Pattern',
          duration: '30 mins',
          prerequisites: ['B2'],
          description: 'Handle errors gracefully to build robust, production-ready workflows.',
          useCase: 'Preventing workflow failures, logging errors, fallback actions',
          concepts: [
            'Error Trigger node',
            'Try-Catch pattern',
            'Continue on Fail',
            'Error outputs',
            'Logging errors',
            'Notifications on failure'
          ],
          technicalDeepDive: {
            title: 'Error Handling Strategies',
            topics: [
              'Types of errors: Network errors, API errors, data validation errors',
              'Continue on Fail setting: Workflow continues even if node fails',
              'Error Trigger node: Catches errors from specific nodes',
              'Error data structure: Contains error message, stack trace, node info',
              'Best practices: Always handle external API failures',
              'Graceful degradation: Provide default values when operations fail',
              'Error logging: Send to monitoring service or database',
              'Retry logic: Automatically retry failed operations'
            ]
          },
          tutorial: [
            'Create workflow with HTTP Request that might fail',
            'Set URL to unreliable endpoint or invalid URL',
            'Enable "Continue on Fail" in node settings',
            'Add IF node after HTTP Request to check for errors',
            'Condition: {{$json["error"]}} exists',
            'True branch: Add error handling (log, notify)',
            'False branch: Continue normal processing',
            'Alternative: Add Error Trigger node',
            'Connect error trigger to notification node',
            'Test by triggering intentional errors',
            'Add Set node to log error details',
            'Practice: Create fallback data when API fails'
          ],
          tips: [
            'Always handle external dependencies failures',
            'Log errors for debugging',
            'Use Error Trigger for critical workflows'
          ]
        }
      ]
    },
    intermediate: {
      id: 'intermediate',
      name: 'Intermediate',
      description: 'Build complex integrations and master data workflows',
      icon: '📈',
      projects: [
        {
          id: 'I1',
          title: 'OAuth 2.0 Authentication: Google Sheets Integration',
          duration: '45 mins',
          prerequisites: ['B3', 'B9'],
          description: 'Master OAuth 2.0 flow by connecting to Google Sheets API.',
          useCase: 'Accessing user-authorized services like Google, Microsoft, Slack',
          concepts: [
            'OAuth 2.0 flow',
            'Authorization vs Authentication',
            'Access tokens',
            'Refresh tokens',
            'Scopes and permissions',
            'Credential management in n8n'
          ],
          technicalDeepDive: {
            title: 'OAuth 2.0 Deep Dive',
            topics: [
              'OAuth 2.0 authorization code flow',
              'Client ID and Client Secret',
              'Authorization URL: User grants permission',
              'Callback URL: Receives authorization code',
              'Exchange code for access token',
              'Access token: Used for API requests',
              'Refresh token: Get new access token when expired',
              'Token expiration: Usually 1 hour',
              'Scopes: Limit what app can access',
              'OAuth vs API keys: User-specific vs application-wide'
            ]
          },
          tutorial: [
            'Go to Google Cloud Console and create project',
            'Enable Google Sheets API',
            'Create OAuth 2.0 credentials (Client ID, Secret)',
            'Set redirect URI to n8n callback URL',
            'In n8n, go to Settings → Credentials',
            'Add new Google Sheets OAuth2 credential',
            'Enter Client ID and Secret',
            'Click "Connect" and authorize access',
            'Create workflow with Google Sheets node',
            'Select your credential',
            'Read data from a sheet',
            'Add data to a sheet',
            'Update existing rows',
            'Understand token refresh happens automatically'
          ],
          tips: [
            'Keep Client Secret secure',
            'Request only necessary scopes',
            'N8n handles token refresh automatically'
          ]
        },
        {
          id: 'I2',
          title: 'Function Node Mastery: Advanced JavaScript',
          duration: '50 mins',
          prerequisites: ['B4', 'B5'],
          description: 'Write complex JavaScript in Function nodes for advanced data processing.',
          useCase: 'Complex calculations, custom logic, multi-item transformations',
          concepts: [
            'Function node structure',
            'items array',
            'Returning data',
            'Error handling in code',
            'Async/await',
            'External libraries',
            'Debugging techniques'
          ],
          technicalDeepDive: {
            title: 'Function Node Architecture',
            topics: [
              'items array structure: [{json: {}, binary: {}}]',
              'Accessing input: items[0].json.fieldName',
              'Single item vs multiple items processing',
              'Must return items array',
              'Creating new items: items.push({json: {...}})',
              'Using $item() helper function',
              'Async operations: await fetch(), await promise',
              'Try-catch for error handling',
              'Available globals: $, moment, luxon',
              'When to use Function vs built-in nodes'
            ]
          },
          tutorial: [
            'Create workflow with HTTP Request returning user data',
            'Add Function node with starter code',
            'Basic: return items.map(item => ({json: {name: item.json.name.toUpperCase()}}));',
            'Multi-item processing: Process each item in loop',
            'Add new calculated field',
            'Filter items based on complex logic',
            'Aggregate data from multiple items',
            'Use try-catch for error handling',
            'Practice async operations',
            'Add console.log() for debugging',
            'Access previous node data: $node["NodeName"].json',
            'Create custom validation logic',
            'Transform nested structures'
          ],
          tips: [
            'console.log() appears in browser console',
            'Always return items array',
            'Use async/await for API calls in Function node'
          ]
        },
        {
          id: 'I3',
          title: 'Database Operations: PostgreSQL CRUD',
          duration: '55 mins',
          prerequisites: ['B9', 'I2'],
          description: 'Connect to databases and perform Create, Read, Update, Delete operations.',
          useCase: 'Storing workflow data, querying customer databases, data warehousing',
          concepts: [
            'SQL basics',
            'Postgres node',
            'INSERT, SELECT, UPDATE, DELETE',
            'WHERE clauses',
            'Parameterized queries',
            'Connection pooling',
            'Transaction handling'
          ],
          technicalDeepDive: {
            title: 'Database Integration Patterns',
            topics: [
              'SQL basics: SELECT, INSERT, UPDATE, DELETE',
              'WHERE clause: Filter records',
              'Parameterized queries: Prevent SQL injection',
              'Placeholders: $1, $2 in Postgres',
              'JOIN operations: Combine multiple tables',
              'Transactions: All or nothing operations',
              'Connection strings: host, port, database, user, password',
              'Connection pooling: Reuse connections for performance',
              'Error handling: Constraint violations, connection errors',
              'When to use database vs APIs for storage'
            ]
          },
          tutorial: [
            'Set up PostgreSQL instance (local or cloud like Supabase)',
            'Create sample table: users (id, name, email, created_at)',
            'In n8n, add Postgres credential',
            'Create workflow with Manual Trigger',
            'Add Postgres node for INSERT',
            'INSERT INTO users (name, email) VALUES ($1, $2)',
            'Use parameters for values',
            'Add Postgres node for SELECT',
            'SELECT * FROM users WHERE email = $1',
            'Add Postgres node for UPDATE',
            'UPDATE users SET name = $1 WHERE id = $2',
            'Add Postgres node for DELETE',
            'Practice with complex queries',
            'Add error handling for constraint violations'
          ],
          tips: [
            'Always use parameterized queries',
            'Index frequently queried columns',
            'Test queries in SQL client first'
          ]
        },
        {
          id: 'I4',
          title: 'Data Transformation: Split, Merge, Aggregate',
          duration: '45 mins',
          prerequisites: ['B5', 'B6'],
          description: 'Master complex data transformations between services.',
          useCase: 'Reshaping API responses, combining data from multiple sources',
          concepts: [
            'Split Out node',
            'Merge node',
            'Aggregate node',
            'Item Lists node',
            'Data restructuring',
            'Flattening nested data'
          ],
          technicalDeepDive: {
            title: 'Data Transformation Patterns',
            topics: [
              'Split Out: Array → Multiple items',
              'Merge: Combine data from different branches',
              'Merge modes: Append, Combine, Choose branch',
              'Aggregate: Multiple items → Single item with array',
              'Item Lists: Convert between item formats',
              'Use cases: API response → Database format',
              'Denormalization: Nested object → Flat structure',
              'Normalization: Flat data → Nested structure',
              'Handling mismatched data structures'
            ]
          },
          tutorial: [
            'Create workflow fetching data with nested arrays',
            'Use Split Out to process each array element',
            'Add transformation logic to each item',
            'Use Merge to combine with other data source',
            'Practice all merge modes',
            'Use Aggregate to group items back together',
            'Transform nested JSON to flat CSV format',
            'Combine data from 3+ sources',
            'Handle missing fields in merges',
            'Create reusable transformation pattern'
          ],
          tips: [
            'Split Out before processing array elements',
            'Choose correct merge mode for use case',
            'Test with sample data first'
          ]
        },
        {
          id: 'I5',
          title: 'Rate Limiting & API Best Practices',
          duration: '40 mins',
          prerequisites: ['B2', 'B8'],
          description: 'Handle API rate limits and implement retry logic.',
          useCase: 'Working with APIs that have usage limits',
          concepts: [
            'Rate limits explained',
            'Retry logic',
            'Exponential backoff',
            'Batch operations',
            'Pagination',
            '429 status code handling'
          ],
          technicalDeepDive: {
            title: 'Rate Limiting Strategies',
            topics: [
              'Rate limits: X requests per minute/hour/day',
              'Rate limit headers: X-RateLimit-Limit, X-RateLimit-Remaining',
              '429 Too Many Requests: Retry after cooldown',
              'Retry-After header: Tells you when to retry',
              'Exponential backoff: Wait 1s, 2s, 4s, 8s...',
              'Batch operations: Send multiple in one request',
              'Queue-based processing: Control request rate',
              'Token bucket algorithm: Understanding how APIs track limits',
              'Monitoring usage: Track remaining quota'
            ]
          },
          tutorial: [
            'Create workflow calling API with rate limits',
            'Add Wait node between requests',
            'Implement retry logic with IF node',
            'Check for 429 status code',
            'Add exponential backoff Wait nodes',
            'Use Loop node for controlled iteration',
            'Implement batch processing',
            'Monitor rate limit headers',
            'Add Set node to track API usage',
            'Create queue system for high-volume processing'
          ],
          tips: [
            'Always respect rate limits',
            'Implement exponential backoff',
            'Monitor API usage proactively'
          ]
        },
        {
          id: 'I6',
          title: 'Pagination: Handling Large Datasets',
          duration: '50 mins',
          prerequisites: ['I2', 'I5'],
          description: 'Fetch and process large datasets that require pagination.',
          useCase: 'Syncing all customer data, processing large reports',
          concepts: [
            'Pagination types',
            'Offset-based pagination',
            'Cursor-based pagination',
            'Link header pagination',
            'Loop until done pattern',
            'Handling API limits'
          ],
          technicalDeepDive: {
            title: 'Pagination Patterns',
            topics: [
              'Why pagination: APIs limit results per request',
              'Offset/Limit: ?page=1&limit=100',
              'Cursor-based: ?cursor=abc123 (more efficient)',
              'Link headers: next, prev, last URLs',
              'Page-based: ?page=2',
              'Detecting last page: Empty results, hasMore=false, page count',
              'Loop until done: While hasMore, fetch next page',
              'Collecting all results: Aggregate pages',
              'Performance: Balance page size vs request count'
            ]
          },
          tutorial: [
            'Create workflow with HTTP Request to paginated API',
            'Use GitHub API: https://api.github.com/users?per_page=10',
            'Add Loop node',
            'Fetch first page',
            'Check Link header for next page URL',
            'Loop until no next page',
            'Collect all results in array',
            'Alternative: Use offset-based pagination',
            'Implement cursor-based pagination',
            'Handle rate limits during pagination',
            'Aggregate all pages into final dataset',
            'Process large datasets in batches'
          ],
          tips: [
            'Start with small page sizes for testing',
            'Monitor total items vs pages fetched',
            'Implement timeout for infinite loops'
          ]
        },
        {
          id: 'I7',
          title: 'Webhook Security: Signature Verification',
          duration: '40 mins',
          prerequisites: ['B7', 'I2'],
          description: 'Secure webhooks by verifying sender signatures.',
          useCase: 'Ensuring webhooks are from legitimate sources',
          concepts: [
            'HMAC signatures',
            'Crypto library',
            'Header-based verification',
            'Replay attack prevention',
            'Webhook secrets'
          ],
          technicalDeepDive: {
            title: 'Webhook Security Deep Dive',
            topics: [
              'HMAC (Hash-based Message Authentication Code)',
              'How it works: Hash(secret + payload) = signature',
              'Common headers: X-Hub-Signature, X-Signature',
              'Verification: Compute hash, compare with received signature',
              'Timestamp validation: Prevent replay attacks',
              'Node.js crypto library',
              'crypto.createHmac("sha256", secret).update(payload).digest("hex")',
              'Security best practices: Keep secrets secure, rotate regularly',
              'What happens if verification fails: Reject request'
            ]
          },
          tutorial: [
            'Create workflow with Webhook trigger',
            'Receive webhook with signature header',
            'Add Function node for signature verification',
            'Get secret from environment variable',
            'Compute HMAC: crypto.createHmac("sha256", secret).update(JSON.stringify($json.body)).digest("hex")',
            'Compare with received signature',
            'Add IF node to check if valid',
            'Invalid: Return 401 error',
            'Valid: Continue processing',
            'Test with valid and invalid signatures',
            'Add timestamp validation',
            'Implement replay attack prevention'
          ],
          tips: [
            'Always verify webhook signatures in production',
            'Log failed verification attempts',
            'Use environment variables for secrets'
          ]
        },
        {
          id: 'I8',
          title: 'Sub-workflows: Building Reusable Components',
          duration: '45 mins',
          prerequisites: ['I2', 'I4'],
          description: 'Create modular, reusable workflows with Execute Workflow node.',
          useCase: 'Shared logic across multiple workflows, maintainability',
          concepts: [
            'Execute Workflow node',
            'Passing data between workflows',
            'Workflow organization',
            'DRY principle',
            'Error handling across workflows'
          ],
          technicalDeepDive: {
            title: 'Workflow Architecture Patterns',
            topics: [
              'When to use sub-workflows: Shared logic, complex workflows',
              'Execute Workflow node: Calls another workflow',
              'Passing data: Input items → Sub-workflow → Output items',
              'Wait vs Fire-and-Forget modes',
              'Error propagation: Sub-workflow errors bubble up',
              'Workflow versioning: Changes affect all callers',
              'Testing sub-workflows independently',
              'Performance: Sub-workflow overhead vs code duplication',
              'Organization: Group related sub-workflows'
            ]
          },
          tutorial: [
            'Create "Enrich Contact" sub-workflow',
            'Input: Email address',
            'Logic: Fetch from CRM, add enrichment data',
            'Output: Enriched contact object',
            'Create main workflow',
            'Add Execute Workflow node',
            'Select "Enrich Contact" workflow',
            'Pass email from previous node',
            'Receive enriched data',
            'Create another sub-workflow for email sending',
            'Chain multiple sub-workflows',
            'Add error handling',
            'Test each sub-workflow independently'
          ],
          tips: [
            'Document sub-workflow inputs/outputs',
            'Keep sub-workflows focused on one task',
            'Version control becomes critical'
          ]
        },
        {
          id: 'I9',
          title: 'JSONata: Advanced Data Querying',
          duration: '45 mins',
          prerequisites: ['B6', 'I4'],
          description: 'Master JSONata for complex data transformations and queries.',
          useCase: 'Complex data filtering, aggregations, transformations',
          concepts: [
            'JSONata syntax',
            'Path expressions',
            'Predicates',
            'Aggregation functions',
            'Complex transformations',
            'Performance benefits'
          ],
          technicalDeepDive: {
            title: 'JSONata Power User Guide',
            topics: [
              'JSONata vs JavaScript: Declarative vs imperative',
              'Path expressions: $.users[0].name',
              'Wildcards: $.users[*].name (all names)',
              'Predicates: $.users[age > 18] (filter)',
              'Functions: $sum(), $count(), $average()',
              'Grouping: $users { $keys(): name }',
              'Transformations: { "fullName": firstName & " " & lastName }',
              'Conditional: $.price > 100 ? "expensive" : "affordable"',
              'When to use JSONata: Complex queries, performance-critical',
              'JSONata playground for testing'
            ]
          },
          tutorial: [
            'Create workflow with complex nested JSON',
            'Use HTTP Request to get sample data',
            'Add Set node with JSONata expression',
            'Extract all emails: $.users[*].email',
            'Filter adults: $.users[age >= 18]',
            'Calculate total: $sum($.orders[*].total)',
            'Group by category: $.products { category: [name] }',
            'Complex transformation: Reshape entire structure',
            'Conditional fields: $.items[price > 50].{ name: name, discounted: price * 0.9 }',
            'Compare performance with JavaScript equivalent',
            'Practice with real API responses'
          ],
          tips: [
            'Use JSONata playground online for testing',
            'Great for read-heavy transformations',
            'Less intuitive than JavaScript initially'
          ]
        },
        {
          id: 'I10',
          title: 'Debugging Workflows: Systematic Approach',
          duration: '40 mins',
          prerequisites: ['B10', 'I2'],
          description: 'Master debugging techniques for complex workflows.',
          useCase: 'Troubleshooting production issues, optimizing workflows',
          concepts: [
            'Execution logs',
            'Pin data',
            'Step-by-step execution',
            'Debug mode',
            'Common error patterns',
            'Performance profiling'
          ],
          technicalDeepDive: {
            title: 'Debugging Mastery',
            topics: [
              'Execution panel: View all node outputs',
              'Pin data: Lock node input for testing',
              'Execute node: Test single node',
              'Binary data inspection: Check file contents',
              'Error messages: Read carefully, check stack traces',
              'Common issues: Auth failures, data format mismatches, null references',
              'Network tab: Check actual HTTP requests',
              'Console logs: Function node debugging',
              'Performance: Check execution times',
              'Systematic approach: Isolate, reproduce, fix, verify'
            ]
          },
          tutorial: [
            'Create workflow with intentional bugs',
            'Bug 1: Wrong API endpoint - fix using execution log',
            'Bug 2: Data format mismatch - use Set node to inspect',
            'Bug 3: Null reference error - add null checks',
            'Use Pin Data to test nodes with fixed input',
            'Execute nodes individually',
            'Add console.log in Function nodes',
            'Check execution times for slow nodes',
            'Use IF node to add debug branches',
            'Create debug sub-workflow',
            'Practice systematic debugging',
            'Document common issues and solutions'
          ],
          tips: [
            'Always check execution logs first',
            'Use Pin Data for consistent testing',
            'Add debug branches in complex workflows'
          ]
        }
      ]
    },
    advanced: {
      id: 'advanced',
      name: 'Advanced',
      description: 'Enterprise automation and AI integration',
      icon: '🚀',
      projects: [
        {
          id: 'A1',
          title: 'Vector Database: Pinecone Integration',
          duration: '60 mins',
          prerequisites: ['I1', 'I3'],
          description: 'Implement semantic search with vector embeddings and Pinecone.',
          useCase: 'AI-powered search, document retrieval, recommendation systems',
          concepts: [
            'Vector embeddings',
            'Semantic search',
            'Pinecone API',
            'Upsert operations',
            'Query operations',
            'Similarity scoring'
          ],
          technicalDeepDive: {
            title: 'Vector Databases for AI',
            topics: [
              'What are embeddings: Numerical representations of meaning',
              'Vector databases: Store and search embeddings efficiently',
              'How semantic search works: Query embedding → Find similar vectors',
              'Cosine similarity: Measure vector similarity',
              'Pinecone operations: Upsert (store), Query (search), Delete',
              'Namespaces: Organize vectors by category',
              'Metadata filtering: Combine vector search with filters',
              'Dimensionality: 1536 for OpenAI, 768 for others',
              'Index types: Pod-based vs serverless',
              'Use cases: RAG, semantic search, recommendations'
            ]
          },
          tutorial: [
            'Sign up for Pinecone account',
            'Create index with 1536 dimensions (OpenAI embedding size)',
            'Add Pinecone credential in n8n',
            'Create workflow: Manual Trigger',
            'Add HTTP Request to OpenAI embeddings API',
            'Generate embedding for sample text',
            'Add Pinecone node: Upsert operation',
            'Store embedding with metadata',
            'Add another workflow for querying',
            'Generate query embedding',
            'Use Pinecone Query operation',
            'Get top 5 similar results',
            'Examine similarity scores',
            'Add metadata filtering'
          ],
          tips: [
            'Match embedding dimensions between model and index',
            'Store useful metadata with embeddings',
            'Start with small test dataset'
          ]
        },
        {
          id: 'A2',
          title: 'OpenAI Integration: GPT-4 Workflows',
          duration: '60 mins',
          prerequisites: ['B3', 'I2'],
          description: 'Build AI-powered workflows with OpenAI GPT-4.',
          useCase: 'Content generation, text analysis, data extraction',
          concepts: [
            'OpenAI API',
            'Chat completions',
            'Prompt engineering',
            'Token management',
            'Streaming responses',
            'Function calling'
          ],
          technicalDeepDive: {
            title: 'LLM Integration Deep Dive',
            topics: [
              'Chat completions API: Send messages, get AI response',
              'Messages format: System, user, assistant roles',
              'System message: Sets behavior and context',
              'User message: The actual query',
              'Temperature: 0 = deterministic, 1 = creative',
              'Max tokens: Limit response length',
              'Token counting: ~4 characters per token',
              'Cost management: Track token usage',
              'Streaming: Get response chunks in real-time',
              'Function calling: AI decides to call functions',
              'Rate limits: Different per model tier'
            ]
          },
          tutorial: [
            'Get OpenAI API key',
            'Add OpenAI credential in n8n',
            'Create workflow with Manual Trigger',
            'Add HTTP Request to OpenAI chat completions',
            'Set model: gpt-4-turbo-preview',
            'Add system message: "You are a helpful assistant"',
            'Add user message from workflow input',
            'Parse response and extract AI message',
            'Implement token counting',
            'Add error handling for rate limits',
            'Create prompt template for reuse',
            'Implement streaming response handling',
            'Add function calling example',
            'Build multi-turn conversation'
          ],
          tips: [
            'Use gpt-3.5-turbo for development (cheaper)',
            'Monitor token usage to control costs',
            'Cache responses when possible'
          ]
        },
        {
          id: 'A3',
          title: 'RAG System: Retrieval Augmented Generation',
          duration: '75 mins',
          prerequisites: ['A1', 'A2'],
          description: 'Build a complete RAG system combining vector search and LLMs.',
          useCase: 'AI chatbots with custom knowledge, document Q&A',
          concepts: [
            'RAG architecture',
            'Document chunking',
            'Embedding generation',
            'Semantic retrieval',
            'Context injection',
            'Response generation'
          ],
          technicalDeepDive: {
            title: 'RAG Architecture',
            topics: [
              'RAG workflow: Query → Retrieve relevant docs → Generate answer',
              'Why RAG: Give LLMs access to custom/recent knowledge',
              'Document preparation: Split into chunks (500-1000 tokens)',
              'Chunk overlap: Maintain context across boundaries',
              'Embedding generation: Convert chunks to vectors',
              'Storage: Store in vector database with metadata',
              'Query process: Embed query → Search → Retrieve top K chunks',
              'Context injection: Add retrieved chunks to LLM prompt',
              'Prompt template: "Given context: {chunks}, answer: {query}"',
              'Hybrid search: Combine semantic + keyword search'
            ]
          },
          tutorial: [
            'Workflow 1: Document Ingestion',
            'Split document into chunks (500 tokens each)',
            'Generate embeddings for each chunk',
            'Store in Pinecone with metadata (source, page)',
            'Workflow 2: Query System',
            'Receive user question',
            'Generate query embedding',
            'Search Pinecone for top 5 similar chunks',
            'Construct prompt with retrieved context',
            'Send to GPT-4 with instruction to answer based on context',
            'Return answer with sources',
            'Add confidence scoring',
            'Implement fallback for no relevant docs'
          ],
          tips: [
            'Experiment with chunk sizes',
            'Include source citations in responses',
            'Add "I don\'t know" capability'
          ]
        },
        {
          id: 'A4',
          title: 'Async Operations: Long-Running Tasks',
          duration: '50 mins',
          prerequisites: ['I2', 'I8'],
          description: 'Handle long-running operations without workflow timeouts.',
          useCase: 'Video processing, large data exports, batch operations',
          concepts: [
            'Webhook callbacks',
            'Wait node',
            'Status tracking',
            'Polling patterns',
            'Queue systems'
          ],
          technicalDeepDive: {
            title: 'Async Processing Patterns',
            topics: [
              'Problem: Workflows timeout after 2 hours',
              'Solution 1: Fire and forget with status webhook',
              'Solution 2: Polling - check status repeatedly',
              'Solution 3: Queue system with workers',
              'Pattern: Start job → Return job ID → Webhook on completion',
              'Status tracking: Store job status in database',
              'Wait node: Pause workflow execution',
              'Resume URL: Continue workflow from external trigger',
              'Error handling: Timeout fallbacks',
              'Use cases: AI video generation, large exports, batch processing'
            ]
          },
          tutorial: [
            'Create long-running task (simulate with long Wait)',
            'Workflow 1: Submit job',
            'Store job ID and status in database',
            'Return "Processing" response',
            'Trigger background processing',
            'Workflow 2: Status check endpoint',
            'Query job status from database',
            'Return current status',
            'Workflow 3: Completion callback',
            'Receive completion webhook',
            'Update job status',
            'Send notification to user',
            'Implement polling pattern as alternative',
            'Add timeout handling'
          ],
          tips: [
            'Store job metadata for tracking',
            'Provide status endpoints',
            'Implement proper timeout handling'
          ]
        },
        {
          id: 'A5',
          title: 'Enterprise Error Handling & Monitoring',
          duration: '55 mins',
          prerequisites: ['B10', 'I7', 'I8'],
          description: 'Implement production-grade error handling and monitoring.',
          useCase: 'Production reliability, incident response, debugging',
          concepts: [
            'Centralized error logging',
            'Alert systems',
            'Dead letter queues',
            'Retry strategies',
            'Circuit breakers'
          ],
          technicalDeepDive: {
            title: 'Production Error Handling',
            topics: [
              'Error categories: Transient (retry), permanent (alert), expected (handle)',
              'Retry strategies: Immediate, exponential backoff, max attempts',
              'Circuit breaker: Stop calling failing service temporarily',
              'Dead letter queue: Store failed items for manual review',
              'Error logging: Structured logs with context',
              'Alert routing: Critical → page, warning → email',
              'Monitoring metrics: Error rate, latency, throughput',
              'Incident response: Automated rollback, failover',
              'Error budgets: Acceptable failure rates',
              'Post-mortems: Learn from failures'
            ]
          },
          tutorial: [
            'Create error logging sub-workflow',
            'Capture error details: workflow, node, error message, timestamp',
            'Store in database or send to logging service',
            'Create alert sub-workflow',
            'Implement severity-based routing',
            'Add retry logic with exponential backoff',
            'Create circuit breaker pattern',
            'Track failure count in memory/database',
            'Open circuit after N failures',
            'Implement dead letter queue',
            'Add monitoring dashboard webhook',
            'Create incident response workflow',
            'Test with various failure scenarios'
          ],
          tips: [
            'Separate transient from permanent errors',
            'Don\'t alert on expected errors',
            'Include context in error logs'
          ]
        },
        {
          id: 'A6',
          title: 'Performance Optimization: Batching & Caching',
          duration: '50 mins',
          prerequisites: ['I5', 'I6'],
          description: 'Optimize workflows for high performance and efficiency.',
          useCase: 'High-volume processing, cost reduction, speed improvement',
          concepts: [
            'Batch operations',
            'Caching strategies',
            'Connection pooling',
            'Parallel processing',
            'Query optimization'
          ],
          technicalDeepDive: {
            title: 'Performance Engineering',
            topics: [
              'Batching: Process multiple items in one request (reduce API calls)',
              'Batch size: Balance between throughput and memory',
              'Caching: Store frequently accessed data temporarily',
              'Cache invalidation: When to refresh cached data',
              'TTL (Time to Live): Cache expiration',
              'Parallel execution: Process multiple branches simultaneously',
              'Connection pooling: Reuse database connections',
              'Query optimization: Use indexes, limit fields',
              'Lazy loading: Fetch data only when needed',
              'Profiling: Identify bottlenecks'
            ]
          },
          tutorial: [
            'Create workflow processing 1000 items one-by-one (slow)',
            'Measure execution time',
            'Refactor to batch operations',
            'Process 100 items per API call',
            'Measure new execution time',
            'Implement caching for lookup data',
            'Store cache in workflow static data',
            'Add TTL check',
            'Implement parallel branches',
            'Compare serial vs parallel execution',
            'Optimize database queries',
            'Add connection pooling',
            'Profile workflow execution',
            'Identify and fix bottlenecks'
          ],
          tips: [
            'Batch operations can reduce costs 10-100x',
            'Cache stable data, not frequently changing',
            'Measure before and after optimization'
          ]
        },
        {
          id: 'A7',
          title: 'AI Agents: Multi-Step Reasoning',
          duration: '70 mins',
          prerequisites: ['A2', 'A3'],
          description: 'Build autonomous AI agents that can plan and execute tasks.',
          useCase: 'Complex automation, research assistants, task automation',
          concepts: [
            'Agent architecture',
            'Tool usage',
            'ReAct pattern',
            'Chain of thought',
            'Self-correction'
          ],
          technicalDeepDive: {
            title: 'AI Agent Architecture',
            topics: [
              'Agent definition: AI system that can plan and execute',
              'ReAct pattern: Reason about task → Act → Observe result → Repeat',
              'Tools: Functions agent can call (search, calculate, API calls)',
              'Function calling: LLM decides which tool to use',
              'Chain of thought: Break complex task into steps',
              'Memory: Store conversation and execution history',
              'Self-correction: Detect and fix mistakes',
              'Agent loop: Plan → Execute → Evaluate → Adjust',
              'Safety: Limit iterations, validate actions',
              'Use cases: Research, data analysis, customer service'
            ]
          },
          tutorial: [
            'Define agent tools: search, calculate, fetch_data, send_email',
            'Create tool definition JSON for function calling',
            'Build agent loop workflow',
            'Step 1: Receive user goal',
            'Step 2: Agent plans steps (LLM with available tools)',
            'Step 3: Execute tool based on LLM decision',
            'Step 4: Feed result back to LLM',
            'Step 5: LLM decides next action or completion',
            'Implement tool execution sub-workflows',
            'Add conversation memory',
            'Implement max iteration limit',
            'Add self-correction logic',
            'Test with complex multi-step tasks',
            'Handle agent failures gracefully'
          ],
          tips: [
            'Start with simple, safe tools',
            'Always set max iteration limits',
            'Log agent reasoning for debugging'
          ]
        },
        {
          id: 'A8',
          title: 'Anthropic Claude: Advanced AI Integration',
          duration: '60 mins',
          prerequisites: ['A2'],
          description: 'Integrate Claude AI with its unique features and capabilities.',
          useCase: 'Long context tasks, precise instruction following',
          concepts: [
            'Claude API',
            'Extended context windows',
            'Constitutional AI',
            'Prompt caching',
            'Claude vs GPT differences'
          ],
          technicalDeepDive: {
            title: 'Claude Integration Best Practices',
            topics: [
              'Claude models: Opus (best), Sonnet (balanced), Haiku (fast)',
              'Context window: 200K tokens (vs GPT-4\'s 128K)',
              'System prompts: More instruction-following than GPT',
              'Constitutional AI: More thoughtful, refuses harmful tasks',
              'Prompt caching: Cache large contexts, save costs',
              'API differences: Messages array, different token counting',
              'Use cases: Long document analysis, precise tasks',
              'Cost: Different pricing than OpenAI',
              'Rate limits: Monitor API usage',
              'Best practices: Clear instructions, structured output requests'
            ]
          },
          tutorial: [
            'Get Anthropic API key',
            'Add credential in n8n',
            'Create workflow with HTTP Request to Claude API',
            'Test with simple message',
            'Implement long context task (analyze 50-page document)',
            'Use prompt caching for large context',
            'Compare GPT-4 vs Claude Opus performance',
            'Implement streaming responses',
            'Add token usage tracking',
            'Build comparison workflow: Same task to both models',
            'Analyze differences in responses',
            'Implement fallback: Try Claude, if fails use GPT',
            'Handle rate limits',
            'Optimize costs with appropriate model selection'
          ],
          tips: [
            'Claude excels at long document analysis',
            'Use Haiku for fast, simple tasks',
            'Implement prompt caching for repeated contexts'
          ]
        },
        {
          id: 'A9',
          title: 'Token Management & Cost Optimization',
          duration: '45 mins',
          prerequisites: ['A2', 'A8'],
          description: 'Master token counting and optimize AI workflow costs.',
          useCase: 'Budget control, cost-effective AI implementation',
          concepts: [
            'Token counting',
            'Cost calculation',
            'Model selection',
            'Prompt optimization',
            'Response caching'
          ],
          technicalDeepDive: {
            title: 'LLM Cost Management',
            topics: [
              'Token basics: ~4 chars per token in English',
              'Cost structure: Input tokens + output tokens',
              'Model costs: GPT-4 > Claude Opus > GPT-3.5 > Haiku',
              'Token counting: Use tiktoken library or API',
              'Prompt optimization: Remove unnecessary words',
              'Response length control: Use max_tokens parameter',
              'Caching: Store repeated responses',
              'Model routing: Use cheaper models when possible',
              'Batch processing: Reduce overhead',
              'Monitoring: Track costs in real-time',
              'Budget alerts: Notify when exceeding limits'
            ]
          },
          tutorial: [
            'Install token counting library or use API',
            'Create workflow to count tokens',
            'Count input prompt tokens',
            'Count output tokens from response',
            'Calculate cost: (input_tokens * input_rate) + (output_tokens * output_rate)',
            'Store costs in database',
            'Create cost monitoring dashboard',
            'Implement prompt optimization',
            'Test: Reduce prompt length by 50%',
            'Add response caching for repeated queries',
            'Implement model routing logic',
            'Simple tasks → gpt-3.5-turbo',
            'Complex tasks → gpt-4',
            'Add budget alerts',
            'Create cost report workflow'
          ],
          tips: [
            'Monitor costs from day 1',
            'Cache aggressively',
            'Use smallest model that works'
          ]
        },
        {
          id: 'A10',
          title: 'Workflow Testing & Quality Assurance',
          duration: '50 mins',
          prerequisites: ['I8', 'I10'],
          description: 'Implement testing strategies for reliable workflows.',
          useCase: 'Production confidence, regression prevention',
          concepts: [
            'Test workflows',
            'Mock data',
            'Integration testing',
            'Regression testing',
            'Test automation'
          ],
          technicalDeepDive: {
            title: 'Workflow Testing Strategies',
            topics: [
              'Types of tests: Unit (single node), integration (full workflow), E2E',
              'Mock data: Simulate API responses with Pin Data',
              'Test workflows: Dedicated workflows that test others',
              'Assertions: Check expected outcomes',
              'Edge cases: Test error conditions, empty data, large data',
              'Regression testing: Ensure changes don\'t break existing',
              'Test automation: Run tests on schedule',
              'Test coverage: Measure what % is tested',
              'Test documentation: Document expected behavior',
              'CI/CD integration: Automated testing pipeline'
            ]
          },
          tutorial: [
            'Create production workflow to test',
            'Create test workflow',
            'Use Pin Data to mock API responses',
            'Call production workflow via Execute Workflow',
            'Add assertions: Check output matches expected',
            'Test happy path',
            'Test error conditions',
            'Test edge cases (empty array, null values)',
            'Create test suite workflow',
            'Run all tests sequentially',
            'Report results: Pass/fail count',
            'Send report via email/Slack',
            'Schedule test runs daily',
            'Implement test on deploy pattern'
          ],
          tips: [
            'Write tests for critical workflows',
            'Test error conditions thoroughly',
            'Automate test execution'
          ]
        }
      ]
    },
    expert: {
      id: 'expert',
      name: 'Expert',
      description: 'Build production-grade automation products',
      icon: '👑',
      projects: [
        {
          id: 'E1',
          title: 'Multi-Tenant SaaS Workflow Architecture',
          duration: '90 mins',
          prerequisites: ['A5', 'I3', 'I8'],
          description: 'Design workflows that serve multiple customers securely.',
          useCase: 'Building automation products, SaaS applications',
          concepts: [
            'Tenant isolation',
            'Data segregation',
            'Resource allocation',
            'Billing integration',
            'Usage tracking'
          ],
          technicalDeepDive: {
            title: 'Multi-Tenancy Architecture',
            topics: [
              'Tenant identification: API keys, subdomains, JWT tokens',
              'Data isolation: Separate databases vs shared with tenant_id',
              'Row-level security: Database policies',
              'Workflow routing: Tenant-specific logic',
              'Resource limits: Per-tenant quotas',
              'Usage tracking: Monitor API calls, storage, compute',
              'Billing: Metered usage, subscription tiers',
              'Security: Prevent cross-tenant data access',
              'Performance: Avoid noisy neighbor problems',
              'Scalability: Horizontal scaling per tenant'
            ]
          },
          tutorial: [
            'Design tenant identification strategy',
            'Implement API key-based tenant detection',
            'Create tenant database schema',
            'Add tenant_id to all tables',
            'Implement row-level security policies',
            'Create workflow that filters by tenant',
            'Add usage tracking for each tenant',
            'Store: API calls, data processed, execution time',
            'Implement resource quotas',
            'Block requests exceeding quota',
            'Create billing calculation workflow',
            'Aggregate usage per tenant',
            'Generate invoices',
            'Add admin dashboard for tenant management',
            'Test with multiple mock tenants'
          ],
          tips: [
            'Security is critical - test tenant isolation thoroughly',
            'Track usage from day 1',
            'Implement quotas early'
          ]
        },
        {
          id: 'E2',
          title: 'Custom Node Development',
          duration: '120 mins',
          prerequisites: ['I2', 'A2'],
          description: 'Create custom n8n nodes for specialized integrations.',
          useCase: 'Internal APIs, custom logic, proprietary integrations',
          concepts: [
            'Node.js development',
            'N8n node structure',
            'TypeScript basics',
            'Credential management',
            'Node publishing'
          ],
          technicalDeepDive: {
            title: 'N8n Node Development',
            topics: [
              'Node types: Trigger vs regular, webhook vs polling',
              'Node structure: Description, properties, execute method',
              'INodeType interface: Defines node contract',
              'Properties: Define user-configurable fields',
              'Credentials: Reusable authentication',
              'Execute method: Core logic, return items array',
              'Error handling: Throw NodeApiError, NodeOperationError',
              'TypeScript: Type safety for development',
              'Testing: Unit tests for nodes',
              'Publishing: npm package, n8n community nodes',
              'Versioning: Node version management'
            ]
          },
          tutorial: [
            'Set up n8n node development environment',
            'Clone n8n node starter template',
            'Create simple custom node',
            'Define node description and properties',
            'Implement execute method',
            'Make HTTP request to custom API',
            'Return formatted data',
            'Add credential type',
            'Implement API key authentication',
            'Test node locally',
            'Add error handling',
            'Handle rate limits',
            'Add multiple operations (get, create, update)',
            'Package node as npm package',
            'Publish to npm',
            'Install in n8n instance'
          ],
          tips: [
            'Start with simple nodes',
            'Copy existing node structure',
            'Test thoroughly before publishing'
          ]
        },
        {
          id: 'E3',
          title: 'Event-Driven Architecture with Message Queues',
          duration: '75 mins',
          prerequisites: ['A4', 'I8'],
          description: 'Build scalable systems with message queues (RabbitMQ, Redis).',
          useCase: 'High-volume processing, microservices, decoupled systems',
          concepts: [
            'Message queues',
            'Pub/Sub pattern',
            'Queue workers',
            'Dead letter queues',
            'Message durability'
          ],
          technicalDeepDive: {
            title: 'Message Queue Architecture',
            topics: [
              'Message queue benefits: Decoupling, scaling, reliability',
              'RabbitMQ vs Redis vs AWS SQS',
              'Producer-consumer pattern: Send messages, process async',
              'Queue properties: FIFO, priority, delayed',
              'Pub/Sub: One message, multiple subscribers',
              'Acknowledgment: Confirm message processed',
              'Retry: Requeue failed messages',
              'Dead letter queue: Store permanently failed messages',
              'Message durability: Survive server restarts',
              'Scaling: Add more consumers for throughput'
            ]
          },
          tutorial: [
            'Set up RabbitMQ or Redis instance',
            'Create producer workflow',
            'Connect to message queue',
            'Send message to queue',
            'Create consumer workflow',
            'Poll queue for messages',
            'Process message',
            'Acknowledge completion',
            'Implement retry logic',
            'Failed messages → Retry queue',
            'After N retries → Dead letter queue',
            'Create dead letter queue processor',
            'Alert on DLQ messages',
            'Implement pub/sub pattern',
            'One producer, multiple consumers',
            'Scale consumers based on queue depth'
          ],
          tips: [
            'Use queues for decoupling and scaling',
            'Always acknowledge messages',
            'Monitor queue depth'
          ]
        },
        {
          id: 'E4',
          title: 'Real-Time Data Processing Pipeline',
          duration: '80 mins',
          prerequisites: ['I6', 'A6', 'E3'],
          description: 'Build high-throughput data processing pipelines.',
          useCase: 'Log processing, analytics, data streaming',
          concepts: [
            'Streaming data',
            'Data pipelines',
            'Transformation stages',
            'Error recovery',
            'Monitoring'
          ],
          technicalDeepDive: {
            title: 'Data Pipeline Engineering',
            topics: [
              'Pipeline stages: Ingest → Transform → Store → Analyze',
              'Streaming vs batch: Real-time vs periodic',
              'Data sources: APIs, databases, files, queues',
              'Transformations: Clean, enrich, aggregate',
              'Storage: Database, data warehouse, object storage',
              'Partitioning: Split data for parallel processing',
              'Windowing: Time-based aggregations',
              'Checkpointing: Resume from failures',
              'Exactly-once processing: Idempotency',
              'Monitoring: Data quality, throughput, latency'
            ]
          },
          tutorial: [
            'Design 3-stage pipeline',
            'Stage 1: Ingest data from webhook',
            'Validate incoming data',
            'Send to processing queue',
            'Stage 2: Transform data',
            'Poll queue for items',
            'Clean and enrich data',
            'Call enrichment APIs',
            'Stage 3: Store results',
            'Batch insert to database',
            'Update analytics tables',
            'Implement error recovery',
            'Failed items → Error queue',
            'Retry with exponential backoff',
            'Add monitoring',
            'Track: Items processed, errors, latency',
            'Send metrics to monitoring system',
            'Create alerting rules',
            'Scale processing by adding more workers'
          ],
          tips: [
            'Design for failure recovery',
            'Monitor data quality',
            'Implement backpressure handling'
          ]
        },
        {
          id: 'E5',
          title: 'Advanced Security: Secrets Management & Encryption',
          duration: '60 mins',
          prerequisites: ['I7', 'A5'],
          description: 'Implement enterprise security practices for workflows.',
          useCase: 'Handling sensitive data, compliance requirements',
          concepts: [
            'Secrets management',
            'Encryption at rest',
            'Encryption in transit',
            'Key rotation',
            'Audit logging'
          ],
          technicalDeepDive: {
            title: 'Security Best Practices',
            topics: [
              'Secrets: API keys, passwords, tokens, certificates',
              'Secrets management: External vault (HashiCorp Vault, AWS Secrets Manager)',
              'Environment variables: Never hardcode secrets',
              'Encryption at rest: Encrypt stored data',
              'Encryption in transit: HTTPS, TLS',
              'Key management: Secure key storage, rotation',
              'PII handling: Encrypt, minimize retention',
              'Audit logging: Track who accessed what',
              'Compliance: GDPR, HIPAA, SOC2',
              'Zero-trust: Verify everything',
              'Least privilege: Minimum required permissions'
            ]
          },
          tutorial: [
            'Set up HashiCorp Vault or AWS Secrets Manager',
            'Store API keys in vault',
            'Create workflow to retrieve secrets',
            'Authenticate to vault',
            'Fetch secret',
            'Use in HTTP Request',
            'Never log secret values',
            'Implement encryption for sensitive data',
            'Encrypt before storing in database',
            'Decrypt when retrieving',
            'Use AES-256 encryption',
            'Implement key rotation',
            'Rotate secrets monthly',
            'Update all workflows',
            'Add audit logging',
            'Log: User, action, resource, timestamp',
            'Create security monitoring workflow',
            'Alert on suspicious activities'
          ],
          tips: [
            'Never commit secrets to version control',
            'Rotate secrets regularly',
            'Encrypt sensitive data'
          ]
        },
        {
          id: 'E6',
          title: 'Disaster Recovery & Business Continuity',
          duration: '70 mins',
          prerequisites: ['A5', 'E1'],
          description: 'Build resilient systems that survive failures.',
          useCase: 'Production systems, critical workflows, uptime SLAs',
          concepts: [
            'Backup strategies',
            'Failover',
            'Redundancy',
            'Recovery procedures',
            'RTO and RPO'
          ],
          technicalDeepDive: {
            title: 'Disaster Recovery Planning',
            topics: [
              'RTO (Recovery Time Objective): Max acceptable downtime',
              'RPO (Recovery Point Objective): Max acceptable data loss',
              'Backup strategies: Full, incremental, differential',
              'Backup frequency: Based on RPO',
              'Backup storage: Off-site, different region',
              'Failover: Automatic vs manual switchover',
              'Active-active: Multiple systems running',
              'Active-passive: Backup system on standby',
              'Health checks: Detect failures automatically',
              'Runbooks: Step-by-step recovery procedures',
              'Testing: Regular disaster recovery drills'
            ]
          },
          tutorial: [
            'Design disaster recovery plan',
            'Define RTO (4 hours) and RPO (1 hour)',
            'Implement workflow backup',
            'Export all workflows daily',
            'Store in version control + cloud storage',
            'Backup databases',
            'Automated snapshots every hour',
            'Store in different region',
            'Create health check workflow',
            'Monitor critical workflows',
            'Test webhook endpoints',
            'Check database connectivity',
            'Implement failover logic',
            'If primary fails → Activate secondary',
            'Create recovery runbook',
            'Document step-by-step procedures',
            'Test disaster recovery',
            'Simulate primary system failure',
            'Execute recovery procedures',
            'Measure actual RTO and RPO'
          ],
          tips: [
            'Test recovery regularly',
            'Automate as much as possible',
            'Document everything'
          ]
        },
        {
          id: 'E7',
          title: 'Observability: Metrics, Logging, Tracing',
          duration: '65 mins',
          prerequisites: ['A5', 'E4'],
          description: 'Implement comprehensive observability for production workflows.',
          useCase: 'Production monitoring, troubleshooting, performance optimization',
          concepts: [
            'Metrics',
            'Logging',
            'Distributed tracing',
            'Dashboards',
            'Alerting'
          ],
          technicalDeepDive: {
            title: 'Observability Engineering',
            topics: [
              'Three pillars: Metrics, logs, traces',
              'Metrics: Numbers over time (latency, throughput, errors)',
              'Logging: Event records with context',
              'Tracing: Request path through system',
              'RED metrics: Rate, Errors, Duration',
              'Golden signals: Latency, traffic, errors, saturation',
              'Structured logging: JSON format',
              'Log levels: DEBUG, INFO, WARN, ERROR',
              'Correlation IDs: Track request across services',
              'Dashboards: Grafana, Datadog',
              'Alerting: Proactive notification of issues'
            ]
          },
          tutorial: [
            'Set up monitoring stack (Prometheus + Grafana)',
            'Implement metrics collection',
            'Track: Workflow executions, duration, errors',
            'Send metrics to Prometheus',
            'Create Grafana dashboard',
            'Visualize execution rate',
            'Show error percentage',
            'Display latency percentiles (p50, p95, p99)',
            'Implement structured logging',
            'Log in JSON format',
            'Include: timestamp, level, message, correlation_id',
            'Send logs to Elasticsearch or CloudWatch',
            'Implement distributed tracing',
            'Generate trace ID for each workflow',
            'Pass trace ID to sub-workflows',
            'Visualize request path',
            'Create alerting rules',
            'Alert if error rate > 5%',
            'Alert if latency > 10 seconds',
            'Test observability system'
          ],
          tips: [
            'Implement from the start',
            'Use correlation IDs everywhere',
            'Alert on symptoms, not causes'
          ]
        },
        {
          id: 'E8',
          title: 'API Design: Building Public APIs with N8n',
          duration: '75 mins',
          prerequisites: ['I7', 'A5', 'E1'],
          description: 'Design and expose production-ready APIs using n8n workflows.',
          useCase: 'API products, integrations, webhook services',
          concepts: [
            'REST API design',
            'API versioning',
            'Rate limiting',
            'API documentation',
            'SDK generation'
          ],
          technicalDeepDive: {
            title: 'API Design Best Practices',
            topics: [
              'REST principles: Resources, HTTP methods, status codes',
              'URL design: /api/v1/resources/{id}',
              'Versioning: URL vs header-based',
              'HTTP methods: GET (read), POST (create), PUT (replace), PATCH (update), DELETE',
              'Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error',
              'Request validation: Schema validation',
              'Response format: Consistent structure',
              'Pagination: Page-based or cursor-based',
              'Filtering: Query parameters',
              'Rate limiting: Per user, per API key',
              'API documentation: OpenAPI/Swagger',
              'SDK generation: Auto-generate client libraries'
            ]
          },
          tutorial: [
            'Design API: /api/v1/contacts',
            'GET /contacts - List contacts',
            'GET /contacts/{id} - Get contact',
            'POST /contacts - Create contact',
            'PATCH /contacts/{id} - Update contact',
            'DELETE /contacts/{id} - Delete contact',
            'Implement each endpoint as workflow',
            'Add request validation',
            'Check required fields',
            'Validate data types',
            'Return 400 for invalid requests',
            'Implement authentication',
            'Require API key in header',
            'Add rate limiting',
            'Implement pagination for list endpoint',
            'Create OpenAPI specification',
            'Document all endpoints',
            'Generate Swagger UI',
            'Create API documentation site',
            'Implement versioning',
            '/api/v1/ and /api/v2/'
          ],
          tips: [
            'Design for extensibility',
            'Version from day 1',
            'Provide excellent documentation'
          ]
        },
        {
          id: 'E9',
          title: 'Workflow Optimization: Advanced Performance',
          duration: '60 mins',
          prerequisites: ['A6', 'E4'],
          description: 'Squeeze maximum performance from workflows.',
          useCase: 'High-volume systems, cost optimization, speed critical apps',
          concepts: [
            'Profiling',
            'Query optimization',
            'Memory management',
            'Parallelization',
            'Resource allocation'
          ],
          technicalDeepDive: {
            title: 'Performance Optimization Deep Dive',
            topics: [
              'Profiling: Identify bottlenecks',
              'Execution time: Which nodes are slow',
              'Database queries: Optimize with indexes',
              'API calls: Batch and cache',
              'Memory: Avoid loading large data',
              'Streaming: Process data in chunks',
              'Parallel execution: Split work across branches',
              'Connection pooling: Reuse connections',
              'Lazy loading: Fetch only needed data',
              'Compression: Reduce data transfer',
              'CDN: Cache static assets'
            ]
          },
          tutorial: [
            'Profile slow workflow',
            'Measure execution time per node',
            'Identify bottleneck (database query)',
            'Optimize database query',
            'Add index on queried column',
            'Use SELECT only needed fields',
            'Measure improvement',
            'Identify another bottleneck (API calls)',
            'Implement batching',
            'Process 100 items per call instead of 1',
            'Measure improvement',
            'Add caching',
            'Cache lookup data in memory',
            'Implement parallel processing',
            'Split work into 4 parallel branches',
            'Aggregate results',
            'Measure final performance',
            'Document optimization techniques used',
            'Create before/after comparison'
          ],
          tips: [
            'Measure before optimizing',
            'Focus on biggest bottlenecks first',
            'Test at scale'
          ]
        },
        {
          id: 'E10',
          title: 'Building an AI Automation Product',
          duration: '120 mins',
          prerequisites: ['A3', 'A7', 'E1', 'E8'],
          description: 'Capstone project: Build a complete AI-powered automation product.',
          useCase: 'Launching your own automation product',
          concepts: [
            'Product architecture',
            'User onboarding',
            'Billing integration',
            'Product analytics',
            'Customer success'
          ],
          technicalDeepDive: {
            title: 'Product Development',
            topics: [
              'Product definition: Value proposition, target users',
              'Architecture: Multi-tenant, scalable, secure',
              'User flows: Signup, onboarding, usage',
              'API design: Clean, documented, versioned',
              'Billing: Stripe integration, usage-based',
              'Analytics: Track user behavior, feature usage',
              'Customer success: Onboarding, support, retention',
              'Growth: Viral loops, referrals, marketing',
              'Operations: Monitoring, support, incident response',
              'Launch: Beta, feedback, iteration',
              'Scale: Performance, cost optimization'
            ]
          },
          tutorial: [
            'Define product: AI-powered email automation assistant',
            'Design architecture',
            'Multi-tenant database',
            'API layer for integrations',
            'AI processing workflows',
            'Implement user signup flow',
            'Create account, API key',
            'Send onboarding email',
            'Build core workflows',
            '1. Receive email via webhook',
            '2. Analyze with AI (classify, extract info)',
            '3. Take action based on analysis',
            '4. Send response',
            'Implement API endpoints',
            'POST /analyze - Analyze email',
            'GET /history - Get processing history',
            'Add billing integration',
            'Stripe for payments',
            'Usage-based pricing',
            'Track usage per tenant',
            'Implement analytics',
            'Track: API calls, emails processed, user actions',
            'Create admin dashboard',
            'View users, usage, revenue',
            'Build customer success workflows',
            'Onboarding emails',
            'Usage alerts',
            'Churn prevention',
            'Launch beta version',
            'Invite test users',
            'Collect feedback',
            'Iterate based on feedback'
          ],
          tips: [
            'Start with MVP',
            'Get feedback early',
            'Iterate based on usage data'
          ]
        }
      ]
    }
  }
};

// Knowledge Check Quizzes
const quizzes = {
  beginner: {
    title: 'Beginner Level Assessment',
    passingScore: 70,
    questions: [
      {
        question: 'What is the primary purpose of the Set node in n8n?',
        options: [
          'To trigger workflows manually',
          'To transform and manipulate data',
          'To connect to external APIs',
          'To schedule workflows'
        ],
        correct: 1,
        explanation: 'The Set node is used to transform and manipulate data by setting, modifying, or removing fields in your workflow items.'
      },
      {
        question: 'Which HTTP method is typically used to retrieve data from an API?',
        options: ['POST', 'PUT', 'DELETE', 'GET'],
        correct: 3,
        explanation: 'GET is the HTTP method used to retrieve data from an API without modifying any resources.'
      },
      {
        question: 'What does a 401 HTTP status code indicate?',
        options: ['Success', 'Unauthorized', 'Not Found', 'Server Error'],
        correct: 1,
        explanation: 'A 401 status code means Unauthorized - authentication is required or failed.'
      },
      {
        question: 'In n8n expressions, how do you access data from the current node?',
        options: ['$data', '$json', '$node', '$current'],
        correct: 1,
        explanation: '$json accesses the data from the current node in n8n expressions.'
      },
      {
        question: 'Which array method would you use to transform each item in an array?',
        options: ['filter()', 'map()', 'reduce()', 'find()'],
        correct: 1,
        explanation: 'map() transforms each item in an array and returns a new array with the transformed items.'
      },
      {
        question: 'What is the purpose of JSON.parse()?',
        options: [
          'Convert object to string',
          'Convert string to object',
          'Validate JSON syntax',
          'Format JSON output'
        ],
        correct: 1,
        explanation: 'JSON.parse() converts a JSON string into a JavaScript object.'
      },
      {
        question: 'What is a webhook in n8n?',
        options: [
          'A type of database connection',
          'An HTTP endpoint that receives data from external services',
          'A scheduling mechanism',
          'A data transformation tool'
        ],
        correct: 1,
        explanation: 'A webhook is an HTTP endpoint that allows external services to send data to your n8n workflow in real-time.'
      },
      {
        question: 'What is a cron expression used for?',
        options: [
          'Defining workflow logic',
          'Scheduling recurring tasks',
          'Transforming data',
          'Handling errors'
        ],
        correct: 1,
        explanation: 'Cron expressions define schedules for recurring tasks, specifying when workflows should run automatically.'
      },
      {
        question: 'Which HTTP method is used to create new resources?',
        options: ['GET', 'POST', 'PUT', 'DELETE'],
        correct: 1,
        explanation: 'POST is typically used to create new resources in RESTful APIs.'
      },
      {
        question: 'What does "Continue on Fail" setting do in n8n?',
        options: [
          'Stops the workflow immediately',
          'Allows workflow to continue even if the node fails',
          'Retries the node automatically',
          'Sends an error notification'
        ],
        correct: 1,
        explanation: '"Continue on Fail" allows the workflow to continue executing even if that particular node encounters an error.'
      }
    ]
  },
  intermediate: {
    title: 'Intermediate Level Assessment',
    passingScore: 70,
    questions: [
      {
        question: 'What is the main benefit of OAuth 2.0 over API keys?',
        options: [
          'OAuth is faster',
          'OAuth provides user-specific authorization without sharing passwords',
          'OAuth is easier to implement',
          'OAuth doesn\'t expire'
        ],
        correct: 1,
        explanation: 'OAuth 2.0 allows applications to access user resources without requiring password sharing, providing better security and user control.'
      },
      {
        question: 'In the Function node, what must your code return?',
        options: [
          'A string',
          'A number',
          'An items array',
          'A JSON object'
        ],
        correct: 2,
        explanation: 'The Function node must return an items array in the format [{json: {...}}, ...] to pass data to the next node.'
      },
      {
        question: 'What is a parameterized query in SQL?',
        options: [
          'A query that runs faster',
          'A query with placeholders for values to prevent SQL injection',
          'A query that returns parameters',
          'A query with multiple conditions'
        ],
        correct: 1,
        explanation: 'Parameterized queries use placeholders (like $1, $2) for values, preventing SQL injection attacks and improving security.'
      },
      {
        question: 'What does the Split Out node do?',
        options: [
          'Splits a string into characters',
          'Converts an array field into multiple separate items',
          'Divides numbers',
          'Separates workflows'
        ],
        correct: 1,
        explanation: 'Split Out takes an array within an item and creates separate workflow items for each array element.'
      },
      {
        question: 'What is a 429 HTTP status code?',
        options: [
          'Too Many Requests (rate limit exceeded)',
          'Server Error',
          'Not Found',
          'Unauthorized'
        ],
        correct: 0,
        explanation: 'HTTP 429 means Too Many Requests - you\'ve exceeded the API\'s rate limit and should wait before making more requests.'
      },
      {
        question: 'What is cursor-based pagination?',
        options: [
          'Using page numbers to navigate results',
          'Using a cursor token to get the next set of results',
          'Loading all results at once',
          'Displaying results with a mouse cursor'
        ],
        correct: 1,
        explanation: 'Cursor-based pagination uses a cursor (token) to mark position in results, more efficient than offset-based for large datasets.'
      },
      {
        question: 'How do you verify a webhook signature?',
        options: [
          'Check the sender\'s IP address',
          'Compute HMAC hash of payload with secret and compare to received signature',
          'Use HTTPS only',
          'Check the webhook URL'
        ],
        correct: 1,
        explanation: 'Webhook signature verification involves computing an HMAC hash using your secret key and comparing it to the signature sent by the service.'
      },
      {
        question: 'What is the primary benefit of using sub-workflows?',
        options: [
          'Faster execution',
          'Code reusability and maintainability',
          'Better security',
          'Lower cost'
        ],
        correct: 1,
        explanation: 'Sub-workflows promote code reusability - write logic once, use it in multiple workflows, making maintenance easier.'
      },
      {
        question: 'What is JSONata primarily used for?',
        options: [
          'Creating JSON files',
          'Complex data querying and transformation',
          'Validating JSON',
          'Compressing JSON'
        ],
        correct: 1,
        explanation: 'JSONata is a query and transformation language for JSON data, excellent for complex data manipulation operations.'
      },
      {
        question: 'What is "Pin Data" used for in n8n?',
        options: [
          'Securing sensitive data',
          'Locking node input data for consistent testing',
          'Prioritizing workflows',
          'Marking important nodes'
        ],
        correct: 1,
        explanation: 'Pin Data locks the input data for a node, allowing you to test with consistent, known data without re-running previous nodes.'
      }
    ]
  },
  advanced: {
    title: 'Advanced Level Assessment',
    passingScore: 70,
    questions: [
      {
        question: 'What is the primary purpose of a vector database like Pinecone?',
        options: [
          'Store regular data faster',
          'Store and search vector embeddings for semantic similarity',
          'Replace traditional databases',
          'Generate AI content'
        ],
        correct: 1,
        explanation: 'Vector databases store embeddings (numerical representations of meaning) and enable fast similarity searches for semantic search and AI applications.'
      },
      {
        question: 'In RAG (Retrieval Augmented Generation), what does the retrieval step do?',
        options: [
          'Generates random content',
          'Fetches relevant documents based on semantic similarity to the query',
          'Validates user input',
          'Caches responses'
        ],
        correct: 1,
        explanation: 'In RAG, retrieval finds relevant documents from a knowledge base using semantic search, which are then used as context for the generation step.'
      },
      {
        question: 'What is the temperature parameter in LLM APIs?',
        options: [
          'CPU temperature monitoring',
          'Controls randomness - 0 is deterministic, 1 is creative',
          'API response time',
          'Data freshness'
        ],
        correct: 1,
        explanation: 'Temperature controls randomness in LLM outputs: 0 produces consistent, focused responses while 1 generates more creative, varied outputs.'
      },
      {
        question: 'What is exponential backoff in retry logic?',
        options: [
          'Retry immediately on failure',
          'Wait increasingly longer between retries (1s, 2s, 4s, 8s...)',
          'Never retry',
          'Retry a fixed number of times'
        ],
        correct: 1,
        explanation: 'Exponential backoff increases wait time exponentially between retries, giving systems time to recover and avoiding overwhelming them.'
      },
      {
        question: 'What is a circuit breaker pattern?',
        options: [
          'A security mechanism',
          'Stops calling a failing service temporarily to let it recover',
          'Splits workflow execution',
          'Handles electrical issues'
        ],
        correct: 1,
        explanation: 'Circuit breaker pattern stops calling a consistently failing service temporarily, giving it time to recover and preventing cascade failures.'
      },
      {
        question: 'Why is batching operations important?',
        options: [
          'It looks better in code',
          'Reduces number of API calls, improving performance and reducing costs',
          'Makes debugging easier',
          'Required by most APIs'
        ],
        correct: 1,
        explanation: 'Batching processes multiple items in one operation, dramatically reducing API calls, improving performance, and often reducing costs by 10-100x.'
      },
      {
        question: 'What is the ReAct pattern in AI agents?',
        options: [
          'A JavaScript framework',
          'Reason about task → Act (use tools) → Observe result → Repeat',
          'A database pattern',
          'An error handling approach'
        ],
        correct: 1,
        explanation: 'ReAct pattern enables AI agents to reason, take actions using tools, observe results, and repeat until task completion.'
      },
      {
        question: 'What is prompt caching in Claude API?',
        options: [
          'Storing user prompts',
          'Reusing large context portions to save costs on repeated contexts',
          'Faster API responses',
          'Validating prompts'
        ],
        correct: 1,
        explanation: 'Prompt caching stores large context portions (like documents) and reuses them across requests, significantly reducing token costs.'
      },
      {
        question: 'What is a token in the context of LLMs?',
        options: [
          'An API authentication key',
          'A piece of text (~4 characters) used for processing and pricing',
          'A security certificate',
          'A workflow trigger'
        ],
        correct: 1,
        explanation: 'A token is a piece of text (roughly 4 characters in English) that LLMs process. Tokens are the basis for API pricing and limits.'
      },
      {
        question: 'What is the purpose of mock data in workflow testing?',
        options: [
          'To make fun of workflows',
          'To simulate API responses for consistent, reliable testing',
          'To slow down testing',
          'To hide real data'
        ],
        correct: 1,
        explanation: 'Mock data simulates real API responses, enabling consistent, fast testing without depending on external services or using real data.'
      }
    ]
  },
  expert: {
    title: 'Expert Level Assessment',
    passingScore: 70,
    questions: [
      {
        question: 'In multi-tenant architecture, what is tenant isolation?',
        options: [
          'Physical separation of servers',
          'Ensuring each tenant can only access their own data',
          'Faster processing per tenant',
          'Individual billing accounts'
        ],
        correct: 1,
        explanation: 'Tenant isolation ensures that each customer (tenant) can only access their own data and resources, critical for security in multi-tenant systems.'
      },
      {
        question: 'What is the main advantage of using message queues?',
        options: [
          'Faster processing',
          'Decoupling services and enabling asynchronous processing',
          'Simpler code',
          'Better security'
        ],
        correct: 1,
        explanation: 'Message queues decouple services, allowing asynchronous processing, better scalability, and resilience to service failures.'
      },
      {
        question: 'What is RPO (Recovery Point Objective)?',
        options: [
          'Maximum acceptable downtime',
          'Maximum acceptable data loss (time between backups)',
          'Backup frequency',
          'Recovery speed'
        ],
        correct: 1,
        explanation: 'RPO is the maximum acceptable amount of data loss, measured in time. An RPO of 1 hour means you must backup at least hourly.'
      },
      {
        question: 'What is RTO (Recovery Time Objective)?',
        options: [
          'Maximum acceptable downtime before system must be restored',
          'Backup duration',
          'Data loss tolerance',
          'Testing frequency'
        ],
        correct: 0,
        explanation: 'RTO is the maximum acceptable downtime - how long a system can be unavailable before it must be restored.'
      },
      {
        question: 'What are the three pillars of observability?',
        options: [
          'Frontend, Backend, Database',
          'Metrics, Logs, Traces',
          'Speed, Security, Scale',
          'Input, Process, Output'
        ],
        correct: 1,
        explanation: 'Observability\'s three pillars are: Metrics (numbers over time), Logs (event records), and Traces (request paths through systems).'
      },
      {
        question: 'What is a correlation ID used for?',
        options: [
          'Database relationships',
          'Tracking a single request across multiple services and logs',
          'API authentication',
          'Performance optimization'
        ],
        correct: 1,
        explanation: 'Correlation IDs track a single request as it flows through multiple services, making it easy to find all related logs and traces.'
      },
      {
        question: 'In API design, what is API versioning?',
        options: [
          'Tracking code changes',
          'Maintaining multiple versions of API to ensure backward compatibility',
          'Faster API responses',
          'Security updates'
        ],
        correct: 1,
        explanation: 'API versioning maintains multiple versions (e.g., v1, v2) so existing integrations continue working when you add breaking changes.'
      },
      {
        question: 'What is the purpose of connection pooling?',
        options: [
          'Organizing connections',
          'Reusing database connections to improve performance',
          'Load balancing',
          'Security enhancement'
        ],
        correct: 1,
        explanation: 'Connection pooling maintains a pool of reusable database connections, avoiding the overhead of creating new connections for each request.'
      },
      {
        question: 'What is a dead letter queue (DLQ)?',
        options: [
          'A backup queue',
          'Storage for messages that failed processing after all retries',
          'A priority queue',
          'A temporary queue'
        ],
        correct: 1,
        explanation: 'A dead letter queue stores messages that failed processing after all retry attempts, allowing manual investigation and recovery.'
      },
      {
        question: 'What is the benefit of streaming responses from LLMs?',
        options: [
          'Cheaper costs',
          'Users see response chunks as generated instead of waiting for completion',
          'Better accuracy',
          'Fewer tokens'
        ],
        correct: 1,
        explanation: 'Streaming provides response chunks as they\'re generated, giving users immediate feedback instead of waiting for the entire response.'
      }
    ]
  }
};

// Export for use in app
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { curriculum, quizzes };
}
