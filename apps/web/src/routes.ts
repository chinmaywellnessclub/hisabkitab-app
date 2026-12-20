import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('dashboard', 'routes/dashboard.tsx'),
	route('products', 'routes/products.tsx'),
	route('add-product', 'routes/add-product.tsx'),
	route('customers', 'routes/customers.tsx'),
	route('customers/:id', 'routes/customer-detail.tsx'),
	route('add-customer', 'routes/add-customer.tsx'),
	route('udhari', 'routes/udhari.tsx'),
	route('new-bill', 'routes/new-bill.tsx'),
	route('bills', 'routes/bills.tsx'),
	route('bills/:id', 'routes/bill-detail.tsx'),
	route('bill-ready/:id', 'routes/bill-ready.tsx'),
	route('settings', 'routes/settings.tsx'),
	route('backup', 'routes/backup.tsx'),
	route('login', 'routes/login.tsx'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('llms.txt', 'routes/generated-llms.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
