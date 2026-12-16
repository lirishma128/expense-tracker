let total = 0;

function addExpense(){
  let title = document.getElementById('title').value;
  let amount = document.getElementById('amount').value;
  let category = document.getElementById('category').value;

  if(title == "" || amount == ""){
    alert("Title & Amount ivvu ra!");
    return;
  }

  total = total + Number(amount);
  document.getElementById('total').innerText = "Total: ₹" + total;

  let div = document.createElement('div');
  div.innerText = category + " - " + title + " : ₹" + amount;
  div.style.background = "#0f172a";
  div.style.padding = "10px";
  div.style.marginTop = "8px";
  div.style.borderRadius = "8px";

  document.getElementById('list').appendChild(div);

  document.getElementById('title').value = "";
  document.getElementById('amount').value = "";
}
