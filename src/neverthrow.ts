import { Result, err, ok } from 'neverthrow'

const funcA = (): Result<string, string> => {
    if (true) {
        return err("失敗したぞ")
    }
    return ok("成功したぞ")
}

const val = funcA()

if (val.isOk()) {
    console.log(val.value)
} else {
    console.error(val.error)
}
