import axios from "axios";
import * as cheerio from 'cheerio';
import fs from 'fs';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

if(!fs.existsSync('cache')){
    fs.mkdirSync('cache');
}

const cacheGet = (name) => {
    if(fs.existsSync('cache/' + name + '.html')){
        return fs.readFileSync('cache/' + name + '.html');
    }
    return false;
}

const cacheSet = (name, value) => {
    fs.writeFileSync('cache/' + name + '.html', value);
}

const COUNT = 10;
let url = 'https://www.smbc-comics.com/';

for(let i = 0; i < COUNT; i++){
    let cacheName = url.replace(/[^a-z0-9]/gi, '_');
    let data = cacheGet(cacheName);
    if(!data){
        await sleep(1000);
        console.log('!!!!! LIVE DATA');
        let res = await axios.get(url);
        data = res.data;
        cacheSet(cacheName, data);
    }
    const $ = cheerio.load(data);
    let src = $('#cc-comicbody img').attr('src');
    let title = $('title').text().trim();
    let prev = $('a[rel="prev"]').attr('href');
    console.log(src, title);
    url = prev;
}