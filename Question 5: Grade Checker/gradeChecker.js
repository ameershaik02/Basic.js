function checkGrade(marks) {
    let grade =
        marks >= 90 ? 'Grade: A, Status: Pass' :
            marks >= 80 ? 'Grade: B, Status: Pass' :
                marks >= 70 ? 'Grade: C, Status: Pass' :
                    marks >= 60 ? 'Grade: D, Status: Pass, student passed' :
                        'Grade: F, Status: Fail';

    return grade;
}
console.log(checkGrade(94));         // 'Grade: A, Status: Pass'
console.log(checkGrade(81));        // 'Grade: B, Status: Pass'
console.log(checkGrade(79));       // 'Grade: C, Status: Pass'
console.log(checkGrade(60));      // 'Grade: D, Status: Pass, student passed'
console.log(checkGrade(59));     // 'Grade: F, Status: Fail'