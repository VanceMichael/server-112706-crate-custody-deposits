# 筐池资料约定

pool 是筐池商品的标识。bulk 行的标识表示批号，可以按合同计数；serial 行的标识就是单筐编号。押金按每只计，以分为单位。借出移交成立后记录收取押金，paidCents 是已缴款凭据金额，预约没有缴款凭据。
bundle 按批号或单筐列出笼车内载量，fromConfirmed、toConfirmed 是两方确认数量。双方能分项一致的量可独立办理；差额没有分项依据时仍作为未认领。borrowRefs 是伴随笼车提供的台账线索。accepted 为确认可再借的数量，needsCleaning 需等待复验后结清，scrapped 需由责任方复核后收损耗押金。收到空筐的站点不能决定原缴款方，returnAgents 只授权代还。
