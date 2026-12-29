// Replace any URL below with your own image (local /public path or CDN URL).
const px = (id: number, w = 1200, h = 800, ext = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  devTeam: px(6804068),
  meeting: px(7495291),
  creativeOffice: px(6805154),
  chalkboard: px(39205127),
  coworkersTable: px(23496629),
  laptopDuo: px(6457575),
  brainstorm: px(7495294),
  strategy: px(6476255),
  mugLaptop: px(8424478),
  deskDell: px(1466609),
  twoLaptops: px(1181210),
  chartsTable: px(8145328),
  techFlatlay: `https://images.pexels.com/photos/34140/pexels-photo.jpg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800`,
  cafeLaptop: px(36766738),
  deskBooks: px(1181595),
  glassesLaptop: px(393043),
  openOffice: px(1170412),
  designGroup: `https://images.pexels.com/photos/6224/hands-people-woman-working.jpg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800`,
  editing: px(31313716),
  whiteboard: px(4463588),
  colorGuides: px(7180492),
  packing: px(7289719),
  parcelTablet: px(6169162),
  smallBiz: px(7857540),
  teacher: px(5905749),
  classroom: px(5905964),
  wave: px(34188137, 1600, 1000, "png"),
  gradient: px(6985132, 1600, 1000),
  sculpture: px(31622979, 1600, 1000),
  pastel: px(7130555, 1600, 1000),
};

const pp = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=600&h=720`;

export const PORTRAITS = [pp(29852852), pp(37148308), pp(38197025), pp(9092311), pp(31869537), pp(26872232), pp(39974547), pp(37605831)];
