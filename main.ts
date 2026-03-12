let lastID = 0
let objectID = 0
huskylens2.I2CInit()
huskylens2.switchAlgorithm(huskylens2.Algorithm.AlgorithmSelfLearningClassification)
rekabit.setServoPosition(ServoChannel.S1, 0)
rekabit.setServoPosition(ServoChannel.S2, 0)
rekabit.setServoPosition(ServoChannel.S3, 0)
basic.forever(function () {
    huskylens2.getResultSelfLearningClassification()
    if (huskylens2.availableSelfLearningClassification()) {
        objectID = huskylens2.cachedSelfLearningClassificationResult(huskylens2.SelfLearningClassificationProperty.Id)
        // Only activate if NEW object detected
        if (objectID != lastID) {
            if (objectID == 1) {
                rekabit.setServoPosition(ServoChannel.S1, 90)
                basic.pause(600)
                rekabit.setServoPosition(ServoChannel.S1, 0)
            } else if (objectID == 2) {
                rekabit.setServoPosition(ServoChannel.S2, 90)
                basic.pause(600)
                rekabit.setServoPosition(ServoChannel.S2, 0)
            } else if (objectID == 3) {
                rekabit.setServoPosition(ServoChannel.S3, 90)
                basic.pause(600)
                rekabit.setServoPosition(ServoChannel.S3, 0)
            }
            lastID = objectID
        }
    }
    basic.pause(200)
})
