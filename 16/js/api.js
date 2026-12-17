const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const REQUEST_TIMEOUT = 10000;

const request = async (route, options) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(`${BASE_URL}${route}`, {
      ...options,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Ошибка запроса: ${response.status}`);
    }

    return response;
  } finally {
    clearTimeout(timeoutId);
  }
};

const getData = async () => {
  const response = await request('/data');
  return response.json();
};

const sendData = (body) => request('', {
  method: 'POST',
  body,
});

export { getData, sendData };
