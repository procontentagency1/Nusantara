// Perincian Asia Selatan dan Asia Timur (peta v5).
// Titik adalah kota/pusat wilayah sekitar 1350 (lon, lat); batas hasil Voronoi tetap abstraksi,
// tetapi kepadatan titik kini mengikuti pembagian administratif (lu/circuit, kuni, do, mandala).
const T = { p: 'plains', c: 'coast', j: 'jungle', m: 'mountain' };

export function applyDetail(LAND) {
  const byName = n => LAND.find(s => s[0] === n);
  const add = (nat, status, rows) => {
    for (const r of rows) {
      if (byName(r[0])) throw new Error('nama ganda: ' + r[0]);
      LAND.push([r[0], r[1], r[2], nat, status, T[r[3]], r[4] || 2]);
    }
  };

  // ---- koreksi kepemilikan wilayah lama ----
  // Ssangseong (Hamheung) direbut Yuan pada 1258 dan baru dikembalikan ke Goryeo pada 1356.
  byName('Hamheung')[3] = 'Yuan';
  // Rajahmundry diperintah Reddi, bukan Warangal; Kochi adalah kerajaan sendiri.
  byName('Rajahmundry')[3] = 'Reddi';
  byName('Champa')[1] = 108.45; byName('Champa')[2] = 11.95; byName('Champa')[5] = 'mountain';
  byName('Kochi')[1] = 76.4; byName('Kochi')[2] = 9.9; byName('Kochi')[3] = 'Kochi'; byName('Kochi')[6] = 1;

  // ================= TIONGKOK (Yuan, 1350) =================
  add('Yuan', 'indep', [
    // Zhongshu (Fuli): Hebei, Shandong, Shanxi, Mongolia Dalam
    ['Baoding', 115.47, 38.87, 'p'], ['Zhengding', 114.57, 38.15, 'p'], ['Hejian', 116.1, 38.45, 'p'], ['Daming', 115.15, 36.28, 'p'],
    ['Yizhou', 118.35, 35.05, 'm'], ['Qingzhou', 118.48, 36.69, 'c'], ['Dengzhou', 121.4, 37.55, 'c'], ['Jining', 116.58, 35.4, 'p'],
    ['Datong', 113.3, 40.08, 'm'], ['Pingyang', 111.5, 36.08, 'p'], ['Changzhi', 113.1, 36.2, 'm'], ['Tianjin', 117.2, 39.1, 'c'],
    ['Yongping', 118.85, 39.85, 'c'], ['Daning', 119.3, 41.6, 'm'], ['Xuanhua', 115.05, 40.6, 'm'],
    ['Dongsheng', 111.67, 40.82, 'p'], ['Ordos', 109.8, 39.6, 'p'], ['Yingchang', 117.7, 43.6, 'p'],
    ['Etzina', 101.1, 41.95, 'p'], ['Gobi', 106.0, 43.6, 'p'],
    // Henan Jiangbei
    ['Luoyang', 112.45, 34.62, 'p'], ['Nanyang', 112.53, 33.0, 'p'], ['Xiangyang', 112.12, 32.04, 'p'], ['Yangzhou', 119.42, 32.39, 'p'],
    ['Huaian', 119.0, 33.55, 'c'], ['Hefei', 117.28, 31.86, 'p'], ['Xuzhou', 117.18, 34.26, 'p'], ['Shouchun', 116.8, 32.6, 'p'],
    // Shaanxi dan Gansu
    ['Fengxiang', 107.4, 34.37, 'm'], ['Yanan', 109.5, 36.6, 'm'], ['Hanzhong', 107.03, 33.07, 'm'], ['Pingliang', 106.67, 35.54, 'm'],
    ['Yinchuan', 106.23, 38.49, 'p'], ['Zhangye', 100.45, 38.93, 'p'], ['Dunhuang', 94.66, 40.14, 'm'],
    // Sichuan
    ['Luzhou', 105.44, 28.87, 'm'], ['Leshan', 103.77, 29.57, 'm'], ['Nanchong', 106.08, 30.8, 'p'], ['Yazhou', 103.0, 30.0, 'm'],
    ['Guangyuan', 105.84, 32.43, 'm'], ['Songpan', 103.6, 32.65, 'm'], ['Xichang', 102.27, 27.9, 'm'],
    // Yunnan
    ['Qujing', 103.8, 25.5, 'm'], ['Lijiang', 100.23, 26.87, 'm'], ['Chuxiong', 101.55, 25.04, 'm'], ['Yuanjiang', 101.98, 23.6, 'j'],
    ['Wenshan', 104.25, 23.37, 'm'], ['Baoshan', 99.17, 25.12, 'm'], ['Jinghong', 100.8, 22.0, 'j'],
    // Huguang (termasuk Hunan, Guangxi, Guizhou)
    ['Changsha', 112.98, 28.2, 'p'], ['Yueyang', 113.1, 29.37, 'p'], ['Changde', 111.7, 29.03, 'p'], ['Jingzhou', 112.2, 30.35, 'p'],
    ['Yichang', 111.28, 30.7, 'm'], ['Enshi', 109.5, 30.3, 'm'], ['Hengyang', 112.57, 26.89, 'p'], ['Chenzhou', 113.0, 25.8, 'm'],
    ['Shaoyang', 111.47, 27.24, 'm'], ['Yongzhou', 111.6, 26.0, 'm'], ['Liuzhou', 109.4, 24.3, 'm'], ['Nanning', 108.37, 22.82, 'j'],
    ['Wuzhou', 111.3, 23.5, 'j'], ['Yulin', 110.15, 22.63, 'j'], ['Baise', 106.6, 23.9, 'm'],
    ['Guiyang', 106.7, 26.6, 'm'], ['Zunyi', 106.9, 27.7, 'm'], ['Duyun', 107.5, 26.25, 'm'],
    // Jiangzhe
    ['Suzhou', 120.6, 31.3, 'p'], ['Shanghai', 121.47, 31.23, 'c'], ['Huzhou', 120.1, 30.9, 'p'], ['Shaoxing', 120.58, 30.0, 'p'],
    ['Ningbo', 121.55, 29.87, 'c'], ['Wenzhou', 120.7, 28.0, 'c'], ['Taizhou', 121.4, 28.65, 'c'], ['Jinhua', 119.65, 29.1, 'm'],
    ['Quzhou', 118.87, 28.95, 'm'], ['Zhenjiang', 119.45, 32.2, 'p'], ['Changzhou', 119.97, 31.8, 'p'],
    ['Xuancheng', 118.75, 30.95, 'm'], ['Chizhou', 117.5, 30.65, 'm'], ['Anqing', 117.05, 30.5, 'p'],
    // Jiangxi
    ['Jizhou', 114.98, 27.1, 'm'], ['Ganzhou', 114.93, 25.83, 'm'], ['Linchuan', 116.35, 27.95, 'p'], ['Shangrao', 117.95, 28.45, 'm'],
    ['Ruizhou', 115.37, 28.42, 'p'], ['Yuanzhou', 114.38, 27.8, 'm'],
    // Fujian
    ['Jianou', 118.3, 27.03, 'm'], ['Tingzhou', 116.35, 25.85, 'm'], ['Zhangzhou', 117.65, 24.51, 'c'], ['Putian', 119.0, 25.43, 'c'], ['Shaowu', 117.48, 27.34, 'm'],
    // Guangdong dan Hainan
    ['Huizhou', 114.4, 23.1, 'c'], ['Chaozhou', 116.65, 23.65, 'c'], ['Zhaoqing', 112.47, 23.05, 'p'], ['Shaozhou', 113.6, 24.8, 'm'],
    ['Lianzhou', 112.38, 24.78, 'm'], ['Maoming', 110.9, 21.65, 'c'], ['Leizhou', 110.1, 20.9, 'c'], ['Yazhou Hainan', 109.5, 18.3, 'j'],
    
    // Liaoyang dan timur laut
    ['Shenyang', 123.45, 41.8, 'p'], ['Kaiyuan', 124.0, 42.5, 'p'], ['Beizhen', 121.8, 41.6, 'p'], ['Jinzhou Liaoxi', 121.13, 41.1, 'c'],
    ['Gaizhou', 122.35, 40.4, 'c'], ['Lushun', 121.6, 38.9, 'c'], ['Hailin', 129.4, 44.6, 'm'], ['Hunchun', 130.4, 42.87, 'm'], ['Sulin', 132.0, 43.7, 'm'],
    ['Gilju', 129.33, 40.96, 'm'],
  ]);

  // ================= KOREA (Goryeo) =================
  add('Goryeo', 'indep', [
    ['Hanyang', 126.98, 37.57, 'p'], ['Haeju', 125.7, 38.05, 'c'], ['Anju', 125.65, 39.6, 'p'], ['Sunchon', 126.0, 39.43, 'm'],
    ['Chuncheon', 127.73, 37.88, 'm'], ['Gangneung', 128.9, 37.75, 'c'], ['Chungju', 127.93, 36.97, 'm'], ['Gongju', 127.12, 36.45, 'p'],
    ['Naju', 126.7, 35.0, 'c'], ['Namwon', 127.39, 35.42, 'm'], ['Daegu', 128.6, 35.87, 'p'], ['Jinju', 128.1, 35.18, 'c'],
    ['Andong', 128.73, 36.57, 'm'], ['Sangju', 128.16, 36.41, 'p'],
  ]);

  // ================= JEPANG =================
  add('Ashikaga', 'indep', [
    ['Bungo', 131.6, 33.24, 'm'], ['Hizen', 130.3, 33.25, 'p'], ['Nagasaki', 129.87, 32.75, 'c'], ['Buzen', 130.88, 33.88, 'c'], ['Tsushima', 129.3, 34.3, 'm'],
    ['Iyo', 132.77, 33.84, 'c'], ['Sanuki', 134.04, 34.34, 'p'], ['Awa Shikoku', 134.56, 34.07, 'c'],
    ['Suo', 131.47, 34.18, 'c'], ['Aki', 132.46, 34.4, 'c'], ['Bingo', 133.36, 34.49, 'p'], ['Bizen', 133.93, 34.66, 'p'], ['Inaba', 134.23, 35.5, 'm'],
    ['Hoki', 133.34, 35.43, 'c'], ['Iwami', 132.5, 35.2, 'm'], ['Tajima', 134.8, 35.54, 'm'], ['Tango', 135.2, 35.54, 'c'], ['Tanba', 135.2, 35.07, 'm'],
    ['Settsu', 135.5, 34.69, 'c'], ['Yamato', 135.83, 34.69, 'p'], ['Omi', 136.1, 35.2, 'p'], ['Wakasa', 135.74, 35.5, 'c'],
    ['Kaga', 136.65, 36.56, 'c'], ['Noto', 136.97, 37.04, 'c'], ['Etchu', 137.2, 36.7, 'p'], ['Echigo', 138.9, 37.7, 'p'], ['Shinano', 137.97, 36.24, 'm'],
    ['Hida', 137.25, 36.14, 'm'], ['Mino', 136.76, 35.42, 'p'], ['Owari', 136.9, 35.18, 'p'], ['Mikawa', 137.17, 34.95, 'p'], ['Totomi', 137.73, 34.7, 'p'],
    ['Suruga', 138.38, 34.98, 'c'], ['Kai', 138.57, 35.66, 'm'], ['Sado', 138.4, 38.0, 'c'],
    ['Shimosa', 140.1, 35.6, 'p'], ['Awa Kanto', 139.85, 35.0, 'c'], ['Hitachi', 140.45, 36.37, 'p'], ['Shimotsuke', 139.88, 36.56, 'p'], ['Kozuke', 139.06, 36.39, 'p'],
    ['Tsugaru', 140.47, 40.6, 'c'], ['Morioka', 141.15, 39.7, 'm'], ['Hiraizumi', 141.1, 38.99, 'm'], ['Yamagata', 140.36, 38.25, 'm'], ['Aizu', 139.93, 37.5, 'm'], ['Iwaki', 140.9, 37.05, 'c'],
    ['Hakodate', 140.55, 41.95, 'c'],
  ]);
  add('Yoshino', 'indep', [['Hyuga', 131.42, 31.9, 'c']]);
  add('Komunitas Ainu', 'indep', [['Esashi', 140.13, 41.87, 'c'], ['Rumoi', 141.64, 43.94, 'c'], ['Abashiri', 144.27, 44.02, 'c']]);
  add('Hokuzan', 'indep', [['Amami', 129.5, 28.4, 'j']]);
    add('Nanzan', 'indep', [['Miyako', 125.3, 24.8, 'j'], ['Yaeyama', 124.15, 24.4, 'j']]);
  add('Komunitas Taiwan', 'indep', [['Taiwan Tengah', 120.7, 24.15, 'p'], ['Taiwan Selatan', 120.75, 22.1, 'j']]);

  // ================= ASIA TENGGARA DARATAN (perbatasan Asia Timur) =================
  add('Dai Viet', 'indep', [
    ['Lang Son', 106.76, 21.85, 'm'], ['Cao Bang', 106.25, 22.67, 'm'], ['Tuyen Quang', 105.2, 21.82, 'm'], ['Hung Hoa', 105.4, 21.32, 'p'],
    ['Nam Dinh', 106.18, 20.43, 'c'], ['Quang Yen', 107.05, 21.0, 'c'], ['Thai Nguyen', 105.84, 21.6, 'm'], ['Quang Binh', 106.6, 17.5, 'c'],
  ]);
  add('Champa', 'foreign', [['Amaravati', 108.2, 15.6, 'c'], ['Kauthara', 109.19, 12.24, 'c'], ['Tay Nguyen', 108.0, 13.98, 'm']]);
  add('Khmer', 'foreign', [['Battambang', 103.2, 13.1, 'p'], ['Phnom Penh', 104.92, 11.57, 'p'], ['Prey Nokor', 106.7, 10.78, 'j'], ['Kampong Cham', 105.4, 12.0, 'p'], ['Stung Treng', 105.97, 13.52, 'j'], ['Phimai', 102.5, 15.2, 'p']]);
  add('Siam', 'foreign', [['Lopburi', 100.65, 14.8, 'p'], ['Suphanburi', 100.12, 14.47, 'p'], ['Phetchaburi', 99.95, 13.1, 'c'], ['Chanthaburi', 102.1, 12.6, 'c']]);
  add('Sukhothai', 'indep', [['Kamphaeng Phet', 99.52, 16.48, 'p']]);
  add('Lan Na', 'indep', [['Chiang Saen', 100.08, 20.27, 'c'], ['Nan', 100.77, 18.78, 'm']]);
  add('Muang Sua', 'indep', [['Xieng Khouang', 103.38, 19.45, 'm'], ['Champasak', 105.78, 14.88, 'p']]);
  add('Pinya', 'indep', [['Bagan', 94.87, 21.17, 'p'], ['Taungoo', 96.43, 18.94, 'p'], ['Prome', 95.22, 18.82, 'p']]);
  add('Arakan', 'indep', [['Launggyet', 93.3, 20.85, 'c', 1], ['Sandoway', 94.3, 18.47, 'c'], ['Sittwe', 92.9, 20.15, 'c']]);

  // ================= TIBET DAN ASIA TENGAH TIMUR =================
  add('Sakya', 'indep', [['Sakya', 88.0, 28.9, 'm', 1], ['Lhasa', 91.1, 29.65, 'm'], ['Nedong', 91.77, 29.2, 'm'], ['Ngari', 81.0, 31.5, 'm']]);
  add('Moghulistan', 'indep', [
    ['Almalik', 80.2, 43.9, 'p', 1], ['Balasagun', 75.3, 42.8, 'p'], ['Kashgar', 75.99, 39.47, 'p'], ['Yarkand', 77.27, 38.4, 'p'], ['Khotan', 79.92, 37.1, 'p'],
    ['Aksu', 80.26, 41.17, 'p'], ['Kucha', 82.96, 41.72, 'p'], ['Lop', 88.17, 39.0, 'p'], ['Turpan', 89.2, 42.95, 'p'], ['Hami', 93.5, 42.83, 'm'],
  ]);
  add('Qaraunas', 'indep', [['Kabul', 69.2, 34.5, 'm', 1], ['Ghazni', 68.4, 33.55, 'm']]);
  add('Horde Emas', 'indep', [['Turkistan', 68.25, 43.3, 'p', 1], ['Taraz', 71.37, 42.9, 'p'], ['Sygnak', 68.2, 44.6, 'p'], ['Sary Arka', 72.5, 45.5, 'p']]);

  // ================= ASIA SELATAN =================
  add('Delhi', 'indep', [
    ['Sirhind', 76.4, 30.34, 'p'], ['Dipalpur', 73.8, 30.67, 'p'], ['Uch', 71.07, 29.23, 'p'], ['Hansi', 75.97, 29.1, 'p'], ['Meerut', 77.7, 29.0, 'p'],
    ['Kangra', 76.27, 32.1, 'm'], ['Haridwar', 78.16, 29.95, 'm'], ['Kumaon', 79.65, 29.4, 'm'], ['Badaun', 79.1, 28.03, 'p'],
    ['Awadh', 80.95, 26.85, 'p'], ['Kara', 81.85, 25.43, 'p'], ['Bihar', 85.14, 25.6, 'p'], ['Mithila', 85.9, 26.2, 'p'],
    ['Nagaur', 73.73, 27.2, 'p'], ['Ranthambore', 76.45, 26.02, 'm'], ['Gwalior', 78.18, 26.22, 'm'], ['Chanderi', 78.13, 24.72, 'm'], ['Bhilsa', 77.8, 23.5, 'p'],
    ['Patan', 72.1, 23.85, 'p'], ['Junagadh', 70.46, 21.52, 'c'], ['Bharuch', 73.1, 21.9, 'c'], ['Bhuj', 69.67, 23.25, 'c'],
    ['Khandesh', 76.23, 21.3, 'p'], ['Berar', 77.5, 21.25, 'p'],
  ]);
  add('Bahmani', 'indep', [['Bijapur', 75.7, 16.83, 'p'], ['Raichur', 77.35, 16.2, 'p'], ['Kolhapur', 74.23, 16.7, 'm'], ['Pune', 73.85, 18.52, 'm'], ['Chaul', 72.93, 18.55, 'c'], ['Nanded', 77.32, 19.15, 'p']]);
  add('Vijayanagara', 'indep', [
    ['Dwarasamudra', 76.0, 13.2, 'm'], ['Nellore', 79.98, 14.43, 'c'], ['Chandragiri', 79.4, 13.63, 'm'], ['Srirangapatna', 76.7, 12.42, 'p'],
    ['Adoni', 77.28, 15.63, 'p'], ['Honnavar', 74.55, 14.3, 'c'], ['Kolar', 78.13, 13.13, 'm'],
  ]);
  add('Madurai', 'indep', [['Thanjavur', 79.14, 10.78, 'p'], ['Chidambaram', 79.7, 11.4, 'c'], ['Ramnad', 78.83, 9.37, 'c'], ['Tirunelveli', 77.7, 8.73, 'p'], ['Salem', 78.15, 11.65, 'm']]);
  add('Warangal', 'indep', [['Golconda', 78.4, 17.38, 'p'], ['Rachakonda', 79.27, 17.05, 'm'], ['Medak', 78.27, 18.04, 'p'], ['Khammam', 80.15, 17.25, 'p'], ['Adilabad', 78.53, 19.67, 'm']]);
  add('Reddi', 'indep', [['Kondavidu', 80.55, 16.24, 'p', 1], ['Ongole', 80.05, 15.5, 'c'], ['Pithapuram', 82.26, 17.11, 'c']]);
  add('Odisha', 'indep', [['Sambalpur', 83.97, 21.47, 'p'], ['Ganjam', 84.8, 19.38, 'c'], ['Balasore', 86.93, 21.5, 'c']]);
  add('Bengal', 'indep', [['Dinajpur', 88.65, 25.62, 'p'], ['Rangpur', 89.25, 25.74, 'p'], ['Jessore', 89.2, 23.17, 'j'], ['Barisal', 90.35, 22.7, 'j'], ['Sylhet', 91.87, 24.9, 'm']]);
  add('Calicut', 'indep', [['Palakkad', 76.65, 10.78, 'm']]);
  add('Kochi', 'indep', [['Thrissur', 76.21, 10.52, 'p']]);
  add('Venad', 'indep', [['Quilon', 76.6, 8.89, 'c', 1], ['Trivandrum', 76.95, 8.5, 'c'], ['Nagercoil', 77.43, 8.18, 'c']]);
  add('Kolathunadu', 'indep', [['Kannur', 75.55, 11.9, 'c', 1], ['Kasaragod', 74.99, 12.5, 'c']]);
  add('Gampola', 'indep', [['Kurunegala', 80.37, 7.49, 'p'], ['Galle', 80.22, 6.03, 'c'], ['Batticaloa', 81.5, 7.75, 'c'], ['Badulla', 81.05, 6.99, 'm']]);
  add('Jaffna', 'indep', [['Vanni', 80.5, 9.0, 'j'], ['Trincomalee', 81.0, 8.6, 'c']]);
  add('Sindh', 'indep', [['Bhakkar', 68.88, 27.7, 'p'], ['Hyderabad Sindh', 68.37, 25.4, 'p'], ['Umarkot', 69.74, 25.36, 'p']]);
  add('Nepal', 'indep', [['Pokhara', 83.98, 28.21, 'm']]);
  add('Kashmir', 'indep', [['Srinagar', 74.8, 34.08, 'm', 1], ['Jammu', 74.86, 32.73, 'm'], ['Ladakh', 77.58, 34.15, 'm']]);
  add('Mewar', 'indep', [['Chittor', 74.64, 24.88, 'm', 1], ['Udaipur', 73.71, 24.58, 'm'], ['Dungarpur', 73.72, 23.84, 'm']]);
  add('Ahom', 'indep', [['Charaideo', 94.99, 27.02, 'j', 1], ['Garhgaon', 94.4, 26.85, 'j'], ['Dimapur', 93.73, 25.9, 'm']]);
  add('Kamata', 'indep', [['Kamatapur', 89.5, 26.4, 'p', 1], ['Guwahati', 91.75, 26.18, 'p'], ['Tezpur', 92.8, 26.63, 'p']]);
  add('Tripura', 'indep', [['Rangamati', 91.48, 23.53, 'j', 1], ['Tripura Utara', 91.6, 24.1, 'j']]);
}
