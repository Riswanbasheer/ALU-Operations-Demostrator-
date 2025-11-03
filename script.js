document.getElementById("computeBtn").addEventListener("click", computeALU);
document.getElementById("resetBtn").addEventListener("click", resetFields);

function computeALU() {
  const A = parseInt(document.getElementById("inputA").value) || 0;
  const B = parseInt(document.getElementById("inputB").value) || 0;
  const operation = document.getElementById("operation").value;

  let result = 0, carry = 0, overflow = 0;

  switch (operation) {
    case "add":
      result = A + B;
      carry = result > 255 ? 1 : 0;
      overflow = ((A & 0x80) === (B & 0x80)) && ((A & 0x80) !== (result & 0x80)) ? 1 : 0;
      break;
    case "sub":
      result = A - B;
      carry = A < B ? 1 : 0;
      overflow = ((A & 0x80) !== (B & 0x80)) && ((A & 0x80) !== (result & 0x80)) ? 1 : 0;
      break;
    case "and":
      result = A & B;
      break;
    case "or":
      result = A | B;
      break;
    case "xor":
      result = A ^ B;
      break;
    case "not":
      result = (~A) & 0xFF;
      break;
    case "lsl":
      result = (A << 1) & 0xFF;
      carry = (A & 0x80) ? 1 : 0;
      break;
    case "lsr":
      result = (A >> 1) & 0xFF;
      carry = (A & 0x01) ? 1 : 0;
      break;
    default:
      result = 0;
  }

  const zero = result === 0 ? 1 : 0;
  const sign = (result & 0x80) ? 1 : 0;

  // Show results
  document.getElementById("outBin").textContent = result.toString(2).padStart(8, '0');
  document.getElementById("outDec").textContent = result;
  document.getElementById("outHex").textContent = "0x" + result.toString(16).toUpperCase();

  document.getElementById("flagZ").textContent = zero;
  document.getElementById("flagS").textContent = sign;
  document.getElementById("flagC").textContent = carry;
  document.getElementById("flagV").textContent = overflow;
}

function resetFields() {
  document.getElementById("inputA").value = "";
  document.getElementById("inputB").value = "";
  document.getElementById("outBin").textContent = "—";
  document.getElementById("outDec").textContent = "—";
  document.getElementById("outHex").textContent = "—";
  document.getElementById("flagZ").textContent = "—";
  document.getElementById("flagS").textContent = "—";
  document.getElementById("flagC").textContent = "—";
  document.getElementById("flagV").textContent = "—";
}