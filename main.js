
let age = Number(prompt("ادخل العمر:"));
let hasSecuritypass =confirm("هل تحمل بطاقة تصريح؟ (لو نعم اضغط ok)");
let isBlacklisted = confirm("هل المستخدم في القائمة السوداء؟ (لو نعم اضغط ok)");
let clearanceLevel = Number(prompt("ادخل مستوى التصريح (1 - 5):"));



if (isBlacklisted) {
    console.log("تم رفض الدخول: المستخدم محظور.");
}

else if (age < 18 || !hasSecuritypass) {
    console.log("تم رفض الدخول: الشروط الأساسية غير مكتملة.");
}

else if (clearanceLevel >= 4) {
    console.log("تم السماح بالدخول: صلاحية كاملة.");
}

else if (clearanceLevel >= 2 && clearanceLevel <= 3) {
    console.log("تم السماح بالدخول: صلاحية محدودة.");
}

else if (!(clearanceLevel > 1) && !(clearanceLevel < 1)) {
    console.log("تم السماح بالدخول: صلاحية زائر فقط.");
}
