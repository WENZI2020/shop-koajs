const Koa = require('koa');
const fs = require('fs');
const path = require('path');
const ws = require('./service/ws.js')
// const respDurationMiddleware = require('./middleware/koa_response_duration');
// const respHeaderMiddleware = require('./middleware/koa_response_header');
// const respDataMiddleware = require('./middleware/koa_response_data');
// const fileUtils = require('./utils/file_utils');
// api.use([respDurationMiddleware, respHeaderMiddleware, respDataMiddleware]);

const api = new Koa();
api.use(async (ctx, next) => {
	const start = Date.now();
	await next();
	const end = Date.now();
	ctx.set('X-Response-Time', end - start + 'ms');
});
api.use(async (ctx, next) => {
	ctx.set("Content-Type", "application/json; charset=utf-8");
	ctx.set("Access-Control-Allow-Origin", "*")
	ctx.set("Access-Control-Allow-Methods", "OPTIONS, GET, PUT, POST, DELETE ")
	await next();
});
api.use(async (ctx, next) => {
	var msg = null;
	var filename = path.join(__dirname, 'json', ctx.request.url.substr(5) + '.json');
	await new Promise((resolve, reject) => {
		fs.readFile(filename, 'utf-8', (error, data) => {
			if (error) {
				reject(error);
			} else if (data) {
				resolve(data);
			}
		});
	}).then((data) => {
		return msg = data;
	}).catch((error) => {
		return msg = JSON.parse(JSON.stringify([{
			msg: '读取文件内容失败, 文件资源不存在',
			status: 404
		}]));
	});
	ctx.response.body = msg;
});
api.listen(8080);
