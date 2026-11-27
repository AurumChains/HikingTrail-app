// ==========================================================
// CONFIGURACION DINAMICA
//
// app.json es JSON puro: no puede leer variables de entorno. Si ahi
// escribieramos "process.env.GOOGLE_MAPS_API_KEY", esa frase llegaria
// al proyecto nativo como texto literal y el mapa saldria gris.
//
// Expo lee primero app.json y le entrega ese resultado a esta funcion
// en el parametro "config". Aqui solo agregamos lo que depende del
// entorno y devolvemos todo lo demas intacto.
//
// Resultado: la llave de Google Maps nunca queda escrita en el
// repositorio. Vive como secreto en EAS y como .env en tu PC.
// ==========================================================

module.exports = ({ config }) => {
  const llaveMaps = process.env.GOOGLE_MAPS_API_KEY;

  // Sin llave devolvemos la configuracion tal cual.
  //
  // Es el caso normal en tu PC: Expo Go dibuja el mapa con la llave
  // de Expo, no con la nuestra, asi que no la necesita. Si en cambio
  // agregaramos el plugin con la llave vacia, el build nativo podria
  // fallar o producir un mapa gris sin decir por que.
  if (!llaveMaps) {
    console.warn(
      '[app.config.js] GOOGLE_MAPS_API_KEY no esta definida. ' +
        'Es normal al usar Expo Go. Pero si este aviso aparece durante ' +
        'un "eas build", el mapa va a salir gris en el APK.'
    );
    return config;
  }

  return {
    ...config,
    plugins: [
      ...(config.plugins ?? []),
      ['react-native-maps', { androidGoogleMapsApiKey: llaveMaps }],
    ],
  };
};
