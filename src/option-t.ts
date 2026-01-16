import { type Result, createErr, createOk } from 'option-t/plain_result'

const funcA = (): Result<string, string> => {
    if (true) {
        return createErr("失敗したぞ")
    }
    return createOk("成功したぞ")
}
const val = funcA()

if (val.ok) {
    console.log(val.val)
} else {
    console.log(val.val)
    console.error(val.err)
}

