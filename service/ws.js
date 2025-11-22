const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
// const fileUtils = require('./utils/file_utils');

module.exports.ws = new WebSocket.Server({
	port: 8888
}).on('connection', (con) => {
	con.on('message', async (repairUrl) => {
		var msg = null;
		var filename = path.join(__dirname.replace('\service', ''), 'json', repairUrl + '.json');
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
			return msg = "[{msg: '读取文件内容失败, 文件资源不存在 ',status: 404}]";
		});
		con.send(msg)
	});
});
