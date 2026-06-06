let s1, s2, s3, s4, s5;
let total;
let percentage;
let grade;

function calculateGrade() {
    total = s1 + s2 + s3 + s4 + s5;
    percentage = total / 5;

    if (percentage >= 90) {
        grade = 'A';
    } else if (percentage >= 80) {
        grade = 'B';
    } else if (percentage >= 70) {
        grade = 'C';
    } else if (percentage >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }

    return { total, percentage, grade };
}
