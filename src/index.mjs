// SPDX-License-Identifier: Apache-2.0
const fields = {
  "offerId": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "requestId": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "requestedOfferId": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "provider": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "consumer": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "offeredKind": {
    "enum": [
      "storage",
      "compute",
      "bandwidth",
      "research",
      "service"
    ]
  },
  "requestedKind": {
    "enum": [
      "storage",
      "compute",
      "bandwidth",
      "research",
      "service"
    ]
  },
  "offeredUnits": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "requestedUnits": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "offerValidUntil": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "now": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  }
};
function valid(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return false;
  const keys = Reflect.ownKeys(x);
  if (keys.length !== Object.keys(fields).length) return false;
  return Object.entries(fields).every(([k, rule]) => {
    const d = Object.getOwnPropertyDescriptor(x, k);
    if (!d || !Object.hasOwn(d, 'value')) return false;
    const v = d.value;
    if (rule.enum) return rule.enum.includes(v);
    if (rule.type === 'integer') return Number.isInteger(v) && v >= rule.minimum && v <= rule.maximum;
    if (rule.type === 'boolean') return typeof v === 'boolean';
    return typeof v === 'string' && v.length <= rule.maxLength && new RegExp(rule.pattern).test(v);
  });
}
const deny = (reason) => ({ok:false,reason,mode:'preview'});
const ok = (result) => ({ok:true,result,mode:'preview'});
export function preview(x) {
  if (!valid(x)) return deny('invalid_input');
  if (x.provider === x.consumer) return deny('self_match');
  if (x.offerId !== x.requestedOfferId || x.offeredKind !== x.requestedKind) return deny('different_offer');
  if (x.now >= x.offerValidUntil) return deny('offer_expired');
  if (x.requestedUnits === 0 || x.requestedUnits > x.offeredUnits) return deny('quantity_unavailable');
  return ok({offerId:x.offerId, requestId:x.requestId, kind:x.requestedKind, units:x.requestedUnits});
}
