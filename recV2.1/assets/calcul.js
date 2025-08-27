function calculer()
{
		document.getElementById("dfp").value = document.getElementById("pcd").value - document.getElementById("pcf").value;
		document.getElementById("tem").value = "100" * document.getElementById("tps").value / document.getElementById("dfp").value;
		document.getElementById("teh").value = Math.trunc(document.getElementById("tem").value / "60");
		document.getElementById("tejm").value = Math.trunc(document.getElementById("tem").value - (document.getElementById("teh").value * "60"));						
		document.getElementById("temtot").value = Math.trunc(document.getElementById("tem").value);		
		document.getElementById("result").value = (document.getElementById("tem").value / "60");
}

function RAZ()
{
		document.getElementById("tps").value = "20";
		document.getElementById("pcd").value = "";
		document.getElementById("pcf").value = "";
		document.getElementById("pcd").value = "";
		document.getElementById("dfp").value = "";
		document.getElementById("tem").value = "";
		document.getElementById("teh").value = "";
		document.getElementById("tejm").value = "";
		document.getElementById("temtot").value = "";
		document.getElementById("result").value = "";	
}	
