async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const resultElement = document.getElementById("result");

  if (amount === "" || amount <= 0) {
    resultElement.innerText = "من فضلك ادخل مبلغ صحيح!";
    return;
  }

  try {
    // استدعاء API مجاني لجلب الأسعار
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();

    if (!data.rates[to]) {
      resultElement.innerText = "العملة غير متاحة.";
      return;
    }

    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    resultElement.innerText = `${amount} ${from} = ${converted} ${to}`;
  } catch (error) {
    resultElement.innerText = "حدث خطأ في جلب البيانات.";
  }
}